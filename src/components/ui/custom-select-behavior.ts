// Pure selection and geometry rules; no React, store or browser dependencies.
interface Option {
  label: string;
  disabled?: boolean;
}

interface Bounds {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export function getNextEnabledIndex(options: readonly Option[], from: number, direction: 1 | -1): number {
  for (let index = from + direction; index >= 0 && index < options.length; index += direction) {
    if (!options[index].disabled) return index;
  }
  return from >= 0 && from < options.length && !options[from].disabled ? from : -1;
}

export function findOptionByPrefix(options: readonly Option[], prefix: string, from: number): number {
  const normalized = prefix.toLocaleLowerCase();
  if (!normalized) return -1;
  for (let step = 1; step <= options.length; step++) {
    const index = ((from + step) % options.length + options.length) % options.length;
    if (!options[index].disabled && options[index].label.trim().toLocaleLowerCase().startsWith(normalized)) return index;
  }
  return -1;
}

export function getSelectPlacement(
  trigger: Bounds, viewport: Bounds, measuredWidth: number, desiredHeight: number,
  align: 'left' | 'right', preferUp: boolean,
) {
  const inset = 8;
  const gap = 6;
  const maxWidth = Math.max(0, Math.min(320, viewport.right - viewport.left - 2 * inset));
  const minWidth = Math.min(maxWidth, Math.max(130, trigger.right - trigger.left));
  const width = Math.min(maxWidth, Math.max(minWidth, measuredWidth));
  const left = Math.max(viewport.left + inset,
    Math.min(align === 'right' ? trigger.right - width : trigger.left, viewport.right - inset - width));
  const above = Math.max(0, trigger.top - gap - viewport.top - inset);
  const below = Math.max(0, viewport.bottom - inset - trigger.bottom - gap);
  const isDropUp = preferUp ? above >= desiredHeight || above >= below
    : below < desiredHeight && above > below;
  return {
    top: isDropUp ? trigger.top - gap : trigger.bottom + gap,
    left, minWidth, maxWidth, maxHeight: isDropUp ? above : below, isDropUp,
  };
}
