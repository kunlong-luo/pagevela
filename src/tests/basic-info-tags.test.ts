import { describe, expect, it } from 'vitest';
import { addJobTargetTags, parseJobTargetTags, removeJobTargetTag } from '../lib/basic-info-tags';

describe('BasicInfoEditor job-target tag transformations', () => {
  it('parses only stored pipe separators, trimming empty entries', () => {
    expect(parseJobTargetTags('  Platform QA ｜ | Data, QA | Platform QA  ')).toEqual(['Platform QA', 'Data, QA', 'Platform QA']);
    expect(parseJobTargetTags('')).toEqual([]);
  });

  it('returns no commit for blank or delimiter-only input', () => {
    expect(addJobTargetTags('Existing', '  ')).toBeNull();
    expect(addJobTargetTags('Existing', '｜|、,，;/；\n')).toBeNull();
  });

  it('appends multilingual tags in insertion order across all incoming delimiters', () => {
    expect(addJobTargetTags('Existing', '甲｜乙|丙、丁,戊，己;庚/辛；壬\n癸')).toBe('Existing ｜ 甲 ｜ 乙 ｜ 丙 ｜ 丁 ｜ 戊 ｜ 己 ｜ 庚 ｜ 辛 ｜ 壬 ｜ 癸');
  });

  it('deduplicates new tags exactly without dropping pre-existing duplicates or changing case', () => {
    expect(addJobTargetTags(' QA | QA ｜ qa ', ' QA, qa, New, New ')).toBe('QA ｜ QA ｜ qa ｜ New');
  });

  it('preserves the existing normalization and commit even for duplicate-only input', () => {
    expect(addJobTargetTags(' QA | QA ', 'QA')).toBe('QA ｜ QA');
  });

  it('removes all exact matches, keeping order, case and other content', () => {
    expect(removeJobTargetTag(' QA ｜ qa | QA ｜ Data, QA ', 'QA')).toBe('qa ｜ Data, QA');
    expect(removeJobTargetTag('QA', 'QA')).toBe('');
    expect(removeJobTargetTag(' QA | Data ', 'missing')).toBe('QA ｜ Data');
  });
});
