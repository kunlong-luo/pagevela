# Contributing to Pagevela

Thanks for helping improve Pagevela. Contributions of all sizes are welcome.

## Before you start

Read [AGENTS.md](AGENTS.md) for repository-first development, task completion and session handoff. The live repository and current CI evidence take precedence over old chat or status snapshots.

- Search existing issues and pull requests before opening a new one.
- Use the bug or feature issue form when possible.
- Keep changes focused. Large unrelated refactors are easier to review as separate pull requests.
- Never include real resume data, access tokens, credentials, or other sensitive information in issues, tests, screenshots, or commits.

## Development setup

Requirements:

- Node.js 24
- pnpm 12.6.x (matching `package.json`)

```bash
git clone https://github.com/kunlong-luo/pagevela.git
cd pagevela
pnpm install --frozen-lockfile
pnpm dev
```

Before opening a pull request, follow the complete validation command list and acceptance gates in [AGENTS.md](AGENTS.md#4-implement-and-validate). That is the maintained engineering checklist; run affected browser tests as well. A local pass does not replace protected CI.

## Contribution workflow

1. Fork the repository or create a feature branch.
2. Branch from the latest `main`.
3. Make the smallest change that solves the problem.
4. Add or update tests when behavior changes.
5. Update the [documentation index](docs/README.md), active guides and versioned evidence when behavior, architecture or release gates change. Keep historical documents factual; do not silently rewrite past release results.
6. Open a pull request and complete the checklist. Record the handoff in that PR or Issue; verify the exact merged main CI and Pages before closing the task.

Recommended branch names:

- `feat/<short-name>`
- `fix/<short-name>`
- `docs/<short-name>`
- `chore/<short-name>`

Recommended commit prefixes follow Conventional Commits where practical: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, and `chore:`.

## Dependency update policy

Pagevela tracks stable dependency releases only.

- Prefer the newest stable release available when upgrading a dependency.
- Stable SemVer releases and the npm `latest` / `stable` channels are allowed.
- Do not use pre-release channels such as `alpha`, `beta`, `rc`, `canary`, `next`, `nightly`, `dev`, `experimental`, or `legacy`.
- CI runs `pnpm check:stable-deps` and rejects direct dependency specs that violate this policy.

## UI changes

**Mandatory:** Follow [Pagevela's Branded UI Component Contract](docs/BRANDED_UI_CONTRACT.md). New UI features must reuse or extend project components, not render browser-default controls, tooltips, native select/date/color pickers, confirmation boxes or scrollbars. Native HTML may be used as an accessible implementation primitive only within a fully branded control.

Before a UI PR, run `pnpm typecheck`, `pnpm test` (native-widget guard), `pnpm lint`, `pnpm build` and `pnpm perf:budget`. Review relevant interactions at mobile, tablet and desktop widths, in both languages and themes. Verify actual clickability, focus and dialog overlays—not just DOM presence.

For visible UI changes, include a short description and screenshots when they help reviewers understand the result. Keep Chinese and English UI copy aligned when a feature is bilingual.

## Security

Do not report vulnerabilities in a public issue. Follow [SECURITY.md](SECURITY.md).

## License

By contributing, you agree that your contributions will be licensed under the repository's MIT License.
