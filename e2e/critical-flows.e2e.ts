import { expect, test } from '@playwright/test';
import { readActiveMarkdown } from './helpers/indexeddb';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.localStorage.setItem('resume-onboarding-v1-complete', '1');
  });
});

test.describe('critical resume flows', () => {
  test('persists Markdown edits locally across reloads', async ({ page }) => {
    await page.goto('/?page=editor');

    await page.getByRole('button', { name: /^(Markdown source editor|Markdown 源码编辑模式)$/ }).click();
    const editor = page.locator('#markdown-textarea');
    await expect(editor).toBeVisible();

    const markdown = [
      '# E2E Candidate',
      '',
      '## 技能',
      '- TypeScript',
      '- React',
    ].join('\n');

    await editor.fill(markdown);

    await expect.poll(() => readActiveMarkdown(page)).toBe(markdown);

    await page.reload();
    await page.getByRole('button', { name: /^(Markdown source editor|Markdown 源码编辑模式)$/ }).click();
    await expect(page.locator('#markdown-textarea')).toHaveValue(markdown);
  });

  test('Ctrl+S saves the latest Markdown locally without opening a browser dialog', async ({ page }) => {
    await page.goto('/?page=editor');
    await page.getByRole('button', { name: /^(Markdown source editor|Markdown 源码编辑模式)$/ }).click();
    const editor = page.locator('#markdown-textarea');
    await expect(editor).toBeVisible();

    const markdown = ['# Keyboard shortcut QA', '', '## Skills', '- Local first'].join('\n');
    await editor.fill(markdown);
    await editor.press('Control+s');

    await expect(page.getByText(/Resume saved locally|简历草稿已手动保存/)).toBeVisible();
    await expect.poll(() => readActiveMarkdown(page)).toBe(markdown);
  });

  test('ATS PDF action reaches the browser print pipeline', async ({ page }) => {
    await page.addInitScript(() => {
      const notifyPrint = () => {
        window.top?.postMessage('pagevela-e2e-print-called', '*');
      };

      window.print = notifyPrint;

      const originalAppendChild = Node.prototype.appendChild;
      Node.prototype.appendChild = function <T extends Node>(node: T): T {
        const appended = originalAppendChild.call(this, node) as T;

        if (node instanceof HTMLIFrameElement) {
          const stubIframePrint = () => {
            try {
              if (node.contentWindow) {
                node.contentWindow.print = notifyPrint;
              }
            } catch {
              // Same-origin print iframe is expected, but never fail the test
              // setup if a browser blocks direct frame access.
            }
          };

          stubIframePrint();
          node.addEventListener('load', stubIframePrint, { once: true });
        }

        return appended;
      };
    });

    await page.goto('/?page=editor');

    await page.evaluate(() => {
      (window as Window & { __e2ePrintCalled?: boolean }).__e2ePrintCalled = false;
      window.addEventListener('message', (event) => {
        if (event.data === 'pagevela-e2e-print-called') {
          (window as Window & { __e2ePrintCalled?: boolean }).__e2ePrintCalled = true;
        }
      });
    });

    const atsButton = page.getByRole('button', {
      name: /Download|下载/,
    }).first();

    await expect(atsButton).toBeVisible();
    await atsButton.click();

    await expect
      .poll(
        () =>
          page.evaluate(
            () =>
              (window as Window & { __e2ePrintCalled?: boolean })
                .__e2ePrintCalled,
          ),
        { timeout: 10_000 },
      )
      .toBe(true);
  });

  test('generates an encrypted share in the UI, rejects a wrong password, and decrypts with the correct one', async ({
    page,
  }) => {
    await page.goto('/?page=editor');

    await page.getByRole('button', { name: /分享简历|Share resume/ }).click();
    const shareDialog = page.getByRole('dialog', { name: /分享简历|Share resume/ });
    await expect(shareDialog).toBeVisible();
    await expect
      .poll(() => shareDialog.evaluate((element) => element.closest('header') === null))
      .toBe(true);

    const password = 'E2E-share-password!42';
    await page.locator('#share-password').fill(password);
    await page.getByRole('button', { name: /生成链接|Generate link/ }).click();

    const generatedLink = page.locator('#generated-share-link');
    await expect(generatedLink).toBeVisible();
    const shareUrl = await generatedLink.inputValue();
    expect(shareUrl).toContain('#share=');
    expect(shareUrl).not.toContain(password);

    await page.keyboard.press('Escape');
    await expect(shareDialog).toBeHidden();

    await page.getByRole('button', { name: /分享简历|Share resume/ }).click();
    await expect(page.locator('#generated-share-link')).toHaveCount(0);
    await expect(page.locator('#share-password')).toHaveValue('');
    await page.keyboard.press('Escape');
    await expect(shareDialog).toBeHidden();

    await page.goto('about:blank');
    await page.goto(shareUrl);

    await expect(
      page.getByRole('heading', { name: /加密简历分享|Encrypted Resume Share/ }),
    ).toBeVisible();

    const passwordInput = page.locator('input[type="password"]');
    await passwordInput.fill('wrong-password');
    await page.getByRole('button', { name: /解密并查看简历|Decrypt & Read Resume/ }).click();

    await expect(
      page.getByText(
        /密码错误，或加密分享链接已被修改|Incorrect password or the encrypted link has been modified/,
      ),
    ).toBeVisible();

    await passwordInput.fill(password);
    await page.getByRole('button', { name: /解密并查看简历|Decrypt & Read Resume/ }).click();

    await expect(
      page.getByRole('heading', {
        name: /在线简历分享|Online Interactive Portfolio/,
      }),
    ).toBeVisible();
  });
});


// Pin the real source overlay contract on both responsive layouts, languages
// and themes. This is DOM/behavior evidence, not a React commit-count benchmark.
for (const language of ['en', 'zh'] as const) {
  for (const theme of ['light', 'dark'] as const) {
    for (const mobile of [false, true]) {
      test('Markdown source overlay: ' + language + ' ' + theme + (mobile ? ' mobile' : ' desktop'), async ({ page }) => {
        await page.setViewportSize(mobile ? { width: 320, height: 568 } : { width: 1280, height: 800 });
        await page.addInitScript(({ language, theme }) => {
          localStorage.setItem('resume_ui_language', language);
          localStorage.setItem('resume_theme_mode', theme);
        }, { language, theme });
        await page.goto('/?page=editor');
        if (theme === 'dark') await expect(page.locator('html')).toHaveClass(/\bdark\b/);
        else await expect(page.locator('html')).not.toHaveClass(/\bdark\b/);
        const sourceButton = page.getByRole('button', { name: language === 'en' ? 'Markdown source editor' : 'Markdown 源码编辑模式', exact: true });
        const formButton = page.getByRole('button', { name: language === 'en' ? 'Form editor' : '表单编辑模式', exact: true });
        await sourceButton.click();
        const editor = page.locator('#markdown-textarea');
        const overlay = page.locator('pre.editor-pre');
        await expect(editor).toBeVisible();
        await expect(overlay).toHaveAttribute('aria-hidden', 'true');
        const original = await editor.elementHandle();
        const markdown = '# Fictional Candidate\n## 技能\n- React\n<b>literal</b> & 中文\n<!-- pagebreak -->';
        await editor.fill(markdown);
        await expect(editor).toHaveValue(markdown);
        await expect.poll(() => overlay.textContent()).toBe(markdown + '\n');
        await expect(overlay.locator('span').filter({ hasText: '# Fictional Candidate' })).toHaveClass(/font-extrabold/);
        await expect(overlay.locator('b')).toHaveCount(0);
        await expect(overlay.locator('span').filter({ hasText: '<!-- pagebreak -->' })).toHaveClass(/text-amber-600/);
        const updated = markdown + '\n- Updated';
        await editor.fill(updated);
        await expect.poll(() => overlay.textContent()).toBe(updated + '\n');
        expect(await original?.evaluate(element => element === document.getElementById('markdown-textarea'))).toBe(true);
        await original?.dispose();
        await formButton.click();
        await expect(editor).toHaveCount(0);
        await sourceButton.click();
        await expect(editor).toHaveValue(updated);
        await expect.poll(() => overlay.textContent()).toBe(updated + '\n');
        await expect.poll(() => readActiveMarkdown(page)).toBe(updated);
      });
    }
  }
}

// Header presentation contract across responsive layouts, UI languages and themes.
for (const language of ['en', 'zh'] as const) {
  for (const theme of ['light', 'dark'] as const) {
    for (const mobile of [false, true]) {
      test('Header quick actions: ' + language + ' ' + theme + (mobile ? ' mobile' : ' desktop'), async ({ page }) => {
        await page.setViewportSize(mobile ? { width: 320, height: 568 } : { width: 1280, height: 800 });
        await page.addInitScript(({ language, theme }) => {
          localStorage.setItem('resume_ui_language', language);
          localStorage.setItem('resume_theme_mode', theme);
        }, { language, theme });
        await page.goto('/?page=editor');
        const en = language === 'en';
        if (theme === 'dark') await expect(page.locator('html')).toHaveClass(/\bdark\b/);
        else await expect(page.locator('html')).not.toHaveClass(/\bdark\b/);
        const languageButton = page.getByRole('button', { name: en ? 'Switch interface to Chinese' : '切换界面为英文', exact: true });
        const themeButton = page.getByRole('button', { name: en ? 'Theme: ' + (theme === 'dark' ? 'Dark' : 'Light') : '主题: ' + (theme === 'dark' ? '深色' : '浅色'), exact: true });
        await expect(languageButton).toBeVisible();
        await expect(themeButton).toBeVisible();
        const trigger = page.getByRole('button', { name: en ? 'Open quick actions menu' : '打开快捷功能菜单', exact: true });
        const panel = page.locator('#mobile-quick-actions');
        await expect(panel).toHaveCount(0);
        if (mobile) {
          await expect(trigger).toBeVisible();
          await trigger.focus();
          await trigger.press('Enter');
          await expect(panel).toBeVisible();
          await expect(trigger).toHaveAttribute('aria-expanded', 'true');
          await expect(panel).toHaveAttribute('aria-modal', 'true');
          const close = panel.getByRole('button', { name: en ? 'Close quick actions menu' : '关闭快捷功能菜单' });
          await expect(close).toBeFocused();
          const grid = panel.getByTestId('mobile-quick-actions-grid');
          const buttons = grid.getByRole('button');
          const ids = ['templates', 'layout', 'style', 'editing-tools', 'management', 'import', 'share', 'help'];
          const labels = en
            ? ['Templates', 'Layout', 'Style', 'Editing tools', 'Resume management', 'Import', 'Share', 'Help']
            : ['模板', '排版', '样式', '编辑工具', '简历管理', '导入', '分享简历', '帮助'];
          for (const [index, id] of ids.entries()) {
            await expect(buttons.nth(index)).toHaveAttribute('data-testid', 'mobile-quick-action-' + id);
            await expect(buttons.nth(index)).toHaveText(labels[index]);
            await expect(buttons.nth(index).locator('svg')).toHaveAttribute('aria-hidden', 'true');
          }
          const count = await buttons.count();
          expect([8, 9]).toContain(count);
          if (count === 9) await expect(buttons.last()).toHaveAttribute('data-testid', 'mobile-quick-action-install');
          await page.keyboard.press('Shift+Tab');
          await expect(buttons.last()).toBeFocused();
          await page.keyboard.press('Tab');
          await expect(close).toBeFocused();
          await page.keyboard.press('Escape');
          await expect(panel).toHaveCount(0);
          await expect(trigger).toBeFocused();
          await expect(trigger).toHaveAttribute('aria-expanded', 'false');
          await trigger.press('Enter');
          await expect(close).toBeFocused();
          await close.click();
          await expect(panel).toHaveCount(0);
          await expect(trigger).toBeFocused();
        } else {
          await expect(trigger).toBeHidden();
          await expect(page.getByRole('button', { name: en ? 'Share resume' : '分享简历', exact: true })).toBeVisible();
        }
        await page.getByRole('button', { name: en ? 'Markdown source editor' : 'Markdown 源码编辑模式', exact: true }).click();
        const markdown = '# Fictional Header QA\n\n## 技能\n- TypeScript';
        await page.locator('#markdown-textarea').fill(markdown);
        await expect.poll(() => readActiveMarkdown(page)).toBe(markdown);
      });
    }
  }
}

// Job-target transformations through the real controlled form and durable draft.
for (const language of ['en', 'zh'] as const) {
  for (const theme of ['light', 'dark'] as const) {
    for (const mobile of [false, true]) {
      test('Basic info job targets: ' + language + ' ' + theme + (mobile ? ' mobile' : ' desktop'), async ({ page }) => {
        await page.setViewportSize(mobile ? { width: 320, height: 568 } : { width: 1280, height: 800 });
        await page.addInitScript(({ language, theme }) => {
          localStorage.setItem('resume_ui_language', language);
          localStorage.setItem('resume_theme_mode', theme);
        }, { language, theme });
        await page.goto('/?page=editor');
        const en = language === 'en';
        if (theme === 'dark') await expect(page.locator('html')).toHaveClass(/\bdark\b/);
        else await expect(page.locator('html')).not.toHaveClass(/\bdark\b/);
        const source = page.getByRole('button', { name: en ? 'Markdown source editor' : 'Markdown 源码编辑模式', exact: true });
        const form = page.getByRole('button', { name: en ? 'Form editor' : '表单编辑模式', exact: true });
        await source.click();
        const initial = '# Fictional Basic QA\n\n## Skills\n- TypeScript';
        await page.locator('#markdown-textarea').fill(initial);
        await expect.poll(() => readActiveMarkdown(page)).toBe(initial);
        await form.click();

        const basic = page.locator('#form-sec-basic');
        const input = basic.getByPlaceholder(en ? 'Press Enter to add tag' : '输入标签后按回车添加', { exact: true });
        const add = basic.getByRole('button', { name: en ? 'Add' : '添加', exact: true });
        await expect(basic.getByPlaceholder(en ? 'e.g., John Doe' : '例如：张三')).toHaveValue('Fictional Basic QA');
        await expect(input).toBeVisible();
        await input.fill('Platform QA, Data QA，Platform QA');
        await input.press('Enter');
        await expect(input).toHaveValue('');
        await expect(input).toBeFocused();
        await expect(basic.getByText('Platform QA', { exact: true })).toHaveCount(1);
        await expect(basic.getByText('Data QA', { exact: true })).toBeVisible();

        await input.fill('  ,； ');
        await input.press('Enter');
        await expect(input).toHaveValue('  ,； ');
        await expect(input).toBeFocused();
        await input.fill('');
        const paste = await input.evaluate(element => {
          const clipboardData = new DataTransfer();
          clipboardData.setData('text/plain', 'Data QA、Systems QA');
          // Exercise the React paste handler with explicit synthetic clipboard data.
          // Engines need not preserve clipboardData passed to ClipboardEvent's constructor.
          const event = new ClipboardEvent('paste', { bubbles: true, cancelable: true });
          Object.defineProperty(event, 'clipboardData', { value: clipboardData });
          return { text: clipboardData.getData('text'), prevented: !element.dispatchEvent(event) };
        });
        expect(paste).toEqual({ text: 'Data QA、Systems QA', prevented: true });
        await expect(input).toHaveValue('');
        await expect(input).toBeFocused();
        await expect(basic.getByText('Data QA', { exact: true })).toHaveCount(1);
        await expect(basic.getByText('Systems QA', { exact: true })).toBeVisible();

        await input.fill('Design QA');
        await add.click();
        await expect(input).toHaveValue('');
        await expect(basic.getByText('Design QA', { exact: true })).toBeVisible();
        await basic.getByText('Data QA', { exact: true }).getByRole('button').click();
        await expect(basic.getByText('Data QA', { exact: true })).toHaveCount(0);
        const expectedSubtitle = 'Platform QA ｜ Systems QA ｜ Design QA';
        await expect.poll(() => readActiveMarkdown(page)).toContain(expectedSubtitle);
        await expect.poll(() => readActiveMarkdown(page)).toContain('- TypeScript');

        await source.click();
        const persisted = await readActiveMarkdown(page);
        expect(persisted).not.toBeNull();
        await expect(page.locator('#markdown-textarea')).toHaveValue(persisted ?? '');
        await page.reload();
        await form.click();
        await expect(basic.getByText('Platform QA', { exact: true })).toBeVisible();
        await expect(basic.getByText('Systems QA', { exact: true })).toBeVisible();
        await expect(basic.getByText('Design QA', { exact: true })).toBeVisible();
        await expect(basic.getByText('Data QA', { exact: true })).toHaveCount(0);
        await expect(basic.getByPlaceholder(en ? 'e.g., John Doe' : '例如：张三')).toHaveValue('Fictional Basic QA');
      });
    }
  }
}
