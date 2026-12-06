#!/usr/bin/env python3
"""Read-only G1 evidence collector. Lexical candidates, not deletion authority."""
import argparse
import collections
import json
import pathlib
import posixpath
import re
import subprocess
from urllib.parse import urlsplit

def git(*args, ok=(0,)):
    p = subprocess.run(["git", *args], capture_output=True)
    if p.returncode not in ok:
        raise RuntimeError(f"git {args[0]} failed ({p.returncode}): {p.stderr.decode(errors='replace')}")
    return p.stdout

def tree(ref):
    result = {}
    for item in git("ls-tree", "-r", "-z", "-l", ref).split(b"\0"):
        if not item:
            continue
        meta, path = item.split(b"\t", 1)
        mode, typ, sha, size = meta.decode().split()
        if typ != "blob":
            raise ValueError(f"Unexpected non-blob: {typ}")
        result[path.decode()] = {"sha": sha, "mode": mode, "bytes": int(size)}
    return result

def resolve_ref(source, value, paths):
    value = value.split("?", 1)[0].split("#", 1)[0]
    if value.startswith("@/"):
        root = value[2:]
    elif value.startswith(("./", "../")):
        root = posixpath.normpath(posixpath.join(posixpath.dirname(source), value))
    elif value.startswith("/pagevela/"):
        root = "public/" + value.removeprefix("/pagevela/")
    elif value.startswith("/"):
        root = "public/" + value.lstrip("/")
    else:
        return []
    variants = [root, *[root + x for x in (".ts", ".tsx", ".js", ".jsx", ".mjs", ".json")],
                *[root + "/index" + x for x in (".ts", ".tsx", ".js", ".jsx")]]
    return [v for v in variants if v in paths]

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--base", required=True)
    parser.add_argument("--head", required=True)
    parser.add_argument("--output", required=True)
    args = parser.parse_args()
    base = tree(args.base)
    inventory = pathlib.Path("docs/engineering/FILE_INVENTORY.md").read_text(encoding="utf-8")
    listed = re.findall(r"^\| \x60([^\x60]+)\x60 \| \x60([0-9a-f]{40})\x60 \| (\d+)/(\d+) \|", inventory, re.M)
    recorded = {path: {"sha": sha, "mode": mode, "bytes": int(size)} for path, sha, mode, size in listed}
    if len(listed) != len(recorded) or recorded != base:
        raise ValueError("Frozen inventory path/hash/mode/size mismatch")
    names = collections.Counter(posixpath.basename(p) for p in base)
    literals = {p: p for p in base}
    literals.update({posixpath.basename(p): p for p in base
                     if len(posixpath.basename(p)) >= 5 and names[posixpath.basename(p)] == 1})
    literal_pattern = re.compile(r"(?<![\w./-])(?:" + "|".join(re.escape(x) for x in
                                 sorted(literals, key=lambda s: (-len(s), s))) + r")(?![\w./-])")
    imports = re.compile(r"""\b(?:from\s*|import\s*\(\s*|import\s+|require\s*\(\s*|new\s+URL\s*\(\s*)['"]([^'"\r\n]+)['"]""")
    links = re.compile(r"""\]\(\s*<?([^\s>)]+)|\b(?:href|src)=['"]([^'"]+)['"]""")
    symbols = re.compile(r"^\s*export\s+(?:default\s+)?(?:async\s+)?(?:function|class|const|let|type|interface|enum)\s+([A-Za-z_$][\w$]*)")
    test_markers = re.compile(r"\b(?:describe|it|test)(?:\.[\w]+)?\s*\(")
    dynamic = re.compile(r"import\s*\(|import\.meta\.glob|new\s+(?:Shared)?Worker|new\s+URL\s*\(|globPatterns|globIgnores|testMatch|includeAssets|readdirSync|readFileSync|writeFileSync")
    urls = re.compile(r"https?://[^\s'\"<>\x60)]+")
    inbound = collections.defaultdict(set)
    outbound = collections.defaultdict(set)
    rows = {}
    def edge(source, dest, line, kind):
        if source == dest:
            return
        inbound[dest].add((source, line, kind))
        outbound[source].add((dest, line, kind))
    for path, meta in base.items():
        raw = git("cat-file", "blob", meta["sha"])
        if len(raw) != meta["bytes"]:
            raise ValueError(f"Blob length mismatch: {path}")
        row = dict(meta, path=path, text=False, symbols=[], headings=[], test_lines=[],
                   dynamic_lines=[], unresolved_local=[], public_urls=[])
        rows[path] = row
        if b"\0" in raw:
            continue
        try:
            content = raw.decode("utf-8")
        except UnicodeDecodeError:
            continue
        row["text"] = True
        row["lines"] = len(content.splitlines())
        # Search multi-line declarations, then capture candidate evidence per line.
        for match in imports.finditer(content):
            line = content.count("\n", 0, match.start()) + 1
            value = match.group(1)
            resolved = resolve_ref(path, value, base)
            for dest in resolved:
                edge(path, dest, line, "import/url candidate")
            if not resolved and value.startswith(("./", "../", "@/")):
                row["unresolved_local"].append({"line": line, "value": value[:240]})
        for no, line in enumerate(content.splitlines(), 1):
            for match in literal_pattern.finditer(line):
                edge(path, literals[match.group()], no, "literal path/name candidate")
            if path.endswith((".md", ".html", ".svg")):
                for match in links.finditer(line):
                    value = match.group(1) or match.group(2)
                    if not value.startswith((".", "/", "#", "http:", "https:")):
                        value = "./" + value
                    for dest in resolve_ref(path, value, base):
                        edge(path, dest, no, "document link candidate")
            m = symbols.match(line)
            if m:
                row["symbols"].append([no, m.group(1)])
            if line.startswith("# ") or line.startswith("## "):
                row["headings"].append([no, line[:160]])
            if test_markers.search(line):
                row["test_lines"].append(no)
            if dynamic.search(line):
                row["dynamic_lines"].append(no)
            for m in urls.finditer(line):
                try:
                    u = urlsplit(m.group())
                    if u.hostname:
                        row["public_urls"].append([no, u.scheme + "://" + u.hostname + u.path[:200]])
                except ValueError:
                    pass
    for path, row in rows.items():
        row["inbound"] = sorted(inbound[path])
        row["outbound"] = sorted(outbound[path])
    # Check actual generated paths after existing quality commands. Distinguish hypothetical paths.
    examples = ["dist/index.html", "dist/sw.js", "node_modules/.pnpm", "coverage/index.html",
                "playwright-report/index.html", "test-results/example/trace.zip", "blob-report/report.zip", "artifacts/promotion/pagevela-demo.mp4",
                "scripts/__pycache__/verify_release_assets.cpython-314.pyc",
                "scripts/tests/__pycache__/test_verify_release_assets.cpython-314.pyc", ".pytest_cache/v/cache/nodeids", ".venv/pyvenv.cfg",
                "tsconfig.tsbuildinfo", ".env.example", "public/og-card.png"]
    probes = []
    for path in examples:
        rule = git("check-ignore", "--no-index", "-v", "--", path, ok=(0, 1)).decode().strip()
        probes.append({"path": path, "exists": pathlib.Path(path).exists(),
                       "tracked": path in base, "ignore_rule": rule or None})
    status = git("status", "--porcelain=v1", "--untracked-files=all").decode().splitlines()
    tracked_diff = git("diff", "HEAD", "--name-status").decode().splitlines()
    candidate = tree("HEAD")
    og_path = "public/og-card.png"
    og_blobs = {"baseline": base[og_path]["sha"], "checkout": candidate[og_path]["sha"],
                "generated": git("hash-object", og_path).decode().strip()}
    actual_cache_paths = sorted(str(p) for p in pathlib.Path("scripts").rglob("*.pyc"))
    for path in actual_cache_paths:
        if not git("check-ignore", "-v", "--", path, ok=(0, 1)).strip():
            raise ValueError(f"Actual Python cache not ignored: {path}")
    if not git("check-ignore", "-v", "--", "artifacts/promotion/pagevela-demo.mp4", ok=(0, 1)).strip():
        raise ValueError("Promotion artifact path not ignored")
    # G1 diagnostic only: do not reset or ignore tracked publication drift.
    # The normal build already writes public/og-card.png; re-render in that same
    # runner and compare the actual distributed file and decoded pixels.
    og_diagnostic_js = r"""
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createCanvas, loadImage } from '@napi-rs/canvas';
const path = 'public/og-card.png';
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const base = execFileSync('git', ['show', process.argv[1] + ':' + path]);
const built = readFileSync(path);
const dist = readFileSync('dist/og-card.png');
function render() {
  execFileSync(process.execPath, ['scripts/generate-og-card.mjs'], {stdio: 'pipe'});
  return readFileSync(path);
}
async function pixels(bytes) {
  const image = await loadImage(bytes);
  const canvas = createCanvas(image.width, image.height);
  const ctx = canvas.getContext('2d');
  ctx.drawImage(image, 0, 0);
  return {width: image.width, height: image.height, data: ctx.getImageData(0, 0, image.width, image.height).data};
}
async function compare(a, b) {
  const x = await pixels(a), y = await pixels(b);
  if (x.width !== y.width || x.height !== y.height) return {same_dimensions:false};
  let changed = 0, maxDelta = 0;
  for (let i = 0; i < x.data.length; i += 4) {
    let delta = 0;
    for (let c = 0; c < 4; c++) delta = Math.max(delta, Math.abs(x.data[i+c] - y.data[i+c]));
    if (delta) changed++;
    maxDelta = Math.max(maxDelta, delta);
  }
  return {same_dimensions:true, width:x.width, height:x.height, changed_pixels:changed, total_pixels:x.width*x.height, max_channel_delta:maxDelta};
}
const first = render(), second = render();
const fonts = {};
for (const family of ['Inter','Arial','sans-serif','monospace']) {
  try { fonts[family] = execFileSync('fc-match', ['-f', '%{family} | %{style}\n',family], {encoding:'utf8'}).trim(); }
  catch { fonts[family] = null; }
}
console.log(JSON.stringify({
  node:process.version, platform:process.platform, arch:process.arch,
  renderer:JSON.parse(readFileSync('node_modules/@napi-rs/canvas/package.json','utf8')).version,
  fontconfig_matches:fonts,
  source_sha256:hash(readFileSync('public/og-card.svg')),
  hashes:{baseline:hash(base), post_build:hash(built), dist:hash(dist), first:hash(first), second:hash(second)},
  baseline_vs_generated:await compare(base,built),
  repeated_render:await compare(first,second),
  dist_vs_post_build:await compare(dist,built)
}));
"""
    og_diagnostic = json.loads(subprocess.check_output(
        ["node", "--input-type=module", "-e", og_diagnostic_js, args.base], text=True))
    if og_diagnostic["hashes"]["post_build"] != og_diagnostic["hashes"]["dist"]:
        raise ValueError("Distributed OG image differs from post-build public image")
    status = git("status", "--porcelain=v1", "--untracked-files=all").decode().splitlines()
    tracked_diff = git("diff", "HEAD", "--name-status").decode().splitlines()
    report = {"base": args.base, "pr_head": args.head, "checkout": git("rev-parse", "HEAD").decode().strip(),
              "base_files": len(base), "candidate_files": len(candidate),
              "deleted": sorted(base.keys() - candidate.keys()),
              "added": sorted(candidate.keys() - base.keys()),
              "changed": sorted(p for p in base.keys() & candidate.keys() if base[p] != candidate[p]),
              "text_files": sum(r["text"] for r in rows.values()), "files": list(rows.values()),
              "status_after_quality": status, "tracked_diff_after_quality": tracked_diff,
              "ignore_probes": probes, "actual_python_cache_paths": actual_cache_paths, "og_blobs": og_blobs, "og_diagnostic": og_diagnostic, "limitations": "Lexical candidates only; no runtime reachability, external network/owner confirmation or hardware proof."}
    output = pathlib.Path(args.output)
    output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("G1_SUMMARY " + json.dumps({k: v for k, v in report.items() if k != "files"}, ensure_ascii=False))
    for row in rows.values():
        compact = {k: row[k] for k in ("path", "sha", "text", "symbols", "headings", "test_lines", "dynamic_lines")}
        for key in ("inbound", "outbound", "unresolved_local", "public_urls"):
            compact[key + "_count"] = len(row[key])
            compact[key] = row[key][:4]
        for key in ("symbols", "headings", "test_lines", "dynamic_lines"):
            compact[key] = compact[key][:5]
        print("G1_FILE " + json.dumps(compact, ensure_ascii=False))
    print("G1 inventory hash coverage verified:", len(base), "baseline blobs")

if __name__ == "__main__":
    main()
