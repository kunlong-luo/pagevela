import { describe, expect, it } from 'vitest';
import { highlightMarkdown } from '../components/editor/markdown-source-highlight';

describe('Markdown source overlay (existing output contract)', () => {
  it('preserves empty, whitespace-only and trailing line behavior', () => {
    expect(highlightMarkdown('')).toBe('&nbsp;');
    expect(highlightMarkdown('  \n\t\n文本\n')).toBe('\n\n文本\n');
  });

  it('escapes input markup and ampersands before highlighting', () => {
    expect(highlightMarkdown('<b>文字</b> & &lt;')).toBe('&lt;b&gt;文字&lt;/b&gt; &amp; &amp;lt;');
    expect(highlightMarkdown('# <img src=x>')).toBe('<span class="text-slate-900 dark:text-slate-100 font-extrabold"># &lt;img src=x&gt;</span>');
  });

  it('preserves heading and list marker classes and bilingual source text', () => {
    expect(highlightMarkdown('# Name\n## 技能\n### Project\n- React\n1. 中文')).toBe([
      '<span class="text-slate-900 dark:text-slate-100 font-extrabold"># Name</span>',
      '<span class="text-blue-600 dark:text-blue-400 font-bold">## 技能</span>',
      '<span class="text-indigo-600 dark:text-indigo-400 font-bold">### Project</span>',
      '<span class="text-indigo-500 dark:text-indigo-400 font-bold">- </span>React',
      '<span class="text-indigo-500 dark:text-indigo-400 font-bold">1. </span>中文',
    ].join('\n'));
  });

  it('preserves divider, page break and quote markup', () => {
    expect(highlightMarkdown('---\n<!-- pagebreak -->\n> Quote')).toBe([
      '<span class="text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 font-semibold">---</span>',
      '<span class="text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 font-semibold">&lt;!-- pagebreak --&gt;</span>',
      '<span class="text-slate-400 dark:text-slate-500 italic font-semibold">&gt; </span><span class="text-slate-500 dark:text-slate-400 italic">Quote</span>',
    ].join('\n'));
  });

  it('preserves inline emphasis, links and stars', () => {
    expect(highlightMarkdown('*italic*')).toBe('<span class="text-slate-500 dark:text-slate-400 italic">*italic*</span>');
    expect(highlightMarkdown('[链接](https://example.com)')).toBe('<span class="text-blue-500 dark:text-blue-400 font-medium underline">[链接]</span><span class="text-slate-400 dark:text-slate-500">(https://example.com)</span>');
    expect(highlightMarkdown('★★★★★')).toBe('<span class="text-amber-500 font-bold">★★★★★</span>');
  });
});
