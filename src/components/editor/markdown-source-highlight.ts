// Markdown source overlay presentation only; not the resume parser or export renderer.
// Keep HTML escaping and replacement order stable; callers own memoization and DOM.
function highlightInline(text: string): string {
  let parsed = text;

  // STAR bold patterns like **[Situation 业务背景]** or **[Task]**
  parsed = parsed.replace(/\*\*\[([^\]]+)\]\*\*/g, '<span class="text-blue-600 dark:text-blue-400 font-bold bg-blue-50/70 dark:bg-blue-950/40">**[$1]**</span>');

  // Inline bold: **text** or __text__
  parsed = parsed.replace(/\*\*([^*]+)\*\*/g, '<span class="text-slate-900 dark:text-slate-100 font-bold">**$1**</span>');
  parsed = parsed.replace(/__([^_]+)__/g, '<span class="text-slate-900 dark:text-slate-100 font-bold">__$1__</span>');

  // Inline italic: *text* or _text_
  parsed = parsed.replace(/\*([^*]+)\*/g, '<span class="text-slate-500 dark:text-slate-400 italic">*$1*</span>');
  parsed = parsed.replace(/_([^_]+)_/g, '<span class="text-slate-500 dark:text-slate-400 italic">_$1_</span>');

  // Inline code: `code`
  parsed = parsed.replace(/`([^`]+)`/g, '<span class="text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 font-semibold">`$1`</span>');

  // Links: [text](url)
  parsed = parsed.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<span class="text-blue-500 dark:text-blue-400 font-medium underline">[$1]</span><span class="text-slate-400 dark:text-slate-500">($2)</span>');

  // Star ratings (e.g. ★★★★☆)
  parsed = parsed.replace(/([★☆]+)/g, '<span class="text-amber-500 font-bold">$1</span>');

  return parsed;
}

export function highlightMarkdown(text: string): string {
  if (!text) return '&nbsp;';

  // 1. Escape HTML
  let html = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // 2. Line by line processing
  const lines = html.split('\n');
  const highlightedLines = lines.map(line => {
    if (line.trim() === '') {
      return '';
    }

    // Headers
    if (line.startsWith('### ')) {
      return `<span class="text-indigo-600 dark:text-indigo-400 font-bold">### ${highlightInline(line.substring(4))}</span>`;
    }
    if (line.startsWith('## ')) {
      return `<span class="text-blue-600 dark:text-blue-400 font-bold">## ${highlightInline(line.substring(3))}</span>`;
    }
    if (line.startsWith('# ')) {
      return `<span class="text-slate-900 dark:text-slate-100 font-extrabold"># ${highlightInline(line.substring(2))}</span>`;
    }

    // Blockquotes
    if (line.startsWith('&gt; ')) {
      return `<span class="text-slate-400 dark:text-slate-500 italic font-semibold">&gt; </span><span class="text-slate-500 dark:text-slate-400 italic">${highlightInline(line.substring(5))}</span>`;
    }

    // Bullet List Items
    if (line.startsWith('- ') || line.startsWith('* ')) {
      return `<span class="text-indigo-500 dark:text-indigo-400 font-bold">${line.substring(0, 2)}</span>${highlightInline(line.substring(2))}`;
    }

    // Numbered List Items
    const numMatch = line.match(/^(\d+\.\s)/);
    if (numMatch) {
      const numPrefix = numMatch[1];
      return `<span class="text-indigo-500 dark:text-indigo-400 font-bold">${numPrefix}</span>${highlightInline(line.substring(numPrefix.length))}`;
    }

    // Divider
    if (line.trim() === '---' || line.trim() === '***') {
      return `<span class="text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 font-semibold">${line}</span>`;
    }

    // Page Break
    if (line.includes('&lt;!-- pagebreak --&gt;')) {
      return line.replace(/&lt;!-- pagebreak --&gt;/g, '<span class="text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 font-semibold">&lt;!-- pagebreak --&gt;</span>');
    }

    return highlightInline(line);
  });

  return highlightedLines.join('\n');
}
