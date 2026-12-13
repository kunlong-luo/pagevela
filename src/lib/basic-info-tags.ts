/** Job-target subtitle transformations. No UI state or persistence ownership. */
export function parseJobTargetTags(subtitle: string): string[] {
  return subtitle ? subtitle.split(/[｜|]/).map(item => item.trim()).filter(Boolean) : [];
}

/** null means no incoming tags: callers must not commit or reset the draft. */
export function addJobTargetTags(subtitle: string, raw: string): string | null {
  if (!raw.trim()) return null;
  const incoming = raw
    .split(/[｜|、,，;/；\n]+/)
    .map(item => item.trim())
    .filter(Boolean);
  if (incoming.length === 0) return null;

  const existingTags = parseJobTargetTags(subtitle);
  const set = new Set(existingTags);
  const updated = [...existingTags];
  for (const tag of incoming) {
    if (!set.has(tag)) {
      set.add(tag);
      updated.push(tag);
    }
  }
  return updated.join(' ｜ ');
}

export function removeJobTargetTag(subtitle: string, tagToRemove: string): string {
  return parseJobTargetTags(subtitle).filter(item => item !== tagToRemove).join(' ｜ ');
}
