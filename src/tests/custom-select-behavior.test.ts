import { describe, expect, it } from 'vitest';
import { findOptionByPrefix, getNextEnabledIndex, getSelectPlacement } from '../components/ui/custom-select-behavior';

describe('CustomSelect keyboard rules', () => {
  const options = [
    { label: 'Alpha' }, { label: 'Alpine', disabled: true },
    { label: 'Beta' }, { label: 'Almond' }, { label: '中国' },
  ];

  it('skips disabled options in either direction and clamps at the ends', () => {
    expect(getNextEnabledIndex(options, -1, 1)).toBe(0);
    expect(getNextEnabledIndex(options, 0, 1)).toBe(2);
    expect(getNextEnabledIndex(options, 2, -1)).toBe(0);
    expect(getNextEnabledIndex(options, options.length, -1)).toBe(4);
    expect(getNextEnabledIndex(options, 4, 1)).toBe(4);
    expect(getNextEnabledIndex(options, 0, -1)).toBe(0);
    expect(getNextEnabledIndex([], -1, 1)).toBe(-1);
    expect(getNextEnabledIndex([{ label: 'disabled', disabled: true }], -1, 1)).toBe(-1);
  });

  it('searches localized prefixes, cycles and ignores disabled matches', () => {
    expect(findOptionByPrefix(options, 'al', 0)).toBe(3);
    expect(findOptionByPrefix(options, 'AL', 3)).toBe(0);
    expect(findOptionByPrefix(options, '中', 0)).toBe(4);
    expect(findOptionByPrefix(options, 'missing', 0)).toBe(-1);
    expect(findOptionByPrefix([], 'a', 0)).toBe(-1);
  });
});

describe('CustomSelect visible viewport placement', () => {
  const viewport = { left: 0, top: 0, right: 320, bottom: 568 };

  it('clamps a wide left-aligned menu and flips when space below is insufficient', () => {
    const result = getSelectPlacement({ left: 250, right: 310, top: 480, bottom: 520 }, viewport, 320, 260, 'left', false);
    expect(result.isDropUp).toBe(true);
    expect(result.left).toBe(8);
    expect(result.maxWidth).toBe(304);
    expect(result.top).toBe(474);
    expect(result.maxHeight).toBe(466);
  });

  it('preserves right alignment when possible and chooses a usable side despite preferred drop-up', () => {
    const result = getSelectPlacement({ left: 200, right: 280, top: 16, bottom: 56 }, viewport, 200, 250, 'right', true);
    expect(result.isDropUp).toBe(false);
    expect(result.left).toBe(80);
    expect(result.maxHeight).toBe(498);
  });

  it('bounds both axes to an offset, reduced visual viewport', () => {
    const result = getSelectPlacement({ left: 70, right: 350, top: 220, bottom: 260 }, { left: 50, right: 250, top: 100, bottom: 300 }, 400, 260, 'right', false);
    expect(result.minWidth).toBe(184);
    expect(result.maxWidth).toBe(184);
    expect(result.left).toBe(58);
    expect(result.maxHeight).toBe(106);
    expect(result.isDropUp).toBe(true);
  });
});
