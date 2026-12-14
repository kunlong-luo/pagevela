import { expect, test, type Locator, type Page } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.localStorage.setItem('resume-onboarding-v1-complete', '1');
  });
});

test.describe('keyboard accessibility', () => {
  test('share dialog traps focus context and restores trigger focus on Escape', async ({
    page,
  }) => {
    await page.goto('/?page=editor');

    const shareButton = page.getByRole('button', { name: /分享简历|Share resume/ });
    await expect(shareButton).toBeVisible();
    await shareButton.focus();
    await expect(shareButton).toBeFocused();

    await shareButton.press('Enter');

    const dialog = page.getByRole('dialog', {
      name: /分享简历|Share resume/,
    });
    await expect(dialog).toBeVisible();

    const focusedInsideDialog = await dialog.evaluate(
      (element) => element.contains(document.activeElement),
    );
    expect(focusedInsideDialog).toBe(true);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(shareButton).toBeFocused();
  });

  test('import dialog restores keyboard focus after Escape', async ({ page }) => {
    await page.goto('/?page=editor');

    const moreButton = page.getByRole('button', {
      name: /More actions|更多操作/,
    });
    await moreButton.focus();
    await moreButton.press('Enter');
    await page
      .getByRole('button', { name: /^(Import|导入)$/ })
      .click();

    const dialog = page.getByRole('dialog', {
      name: /Import Resume|导入简历/,
    });
    await expect(dialog).toBeVisible();

    const focusedInsideDialog = await dialog.evaluate(
      (element) => element.contains(document.activeElement),
    );
    expect(focusedInsideDialog).toBe(true);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(moreButton).toBeFocused();
  });
  test('help dialog restores trigger focus after Escape', async ({ page }) => {
    await page.goto('/?page=editor');

    const moreButton = page.getByRole('button', {
      name: /More actions|更多操作/,
    });
    await moreButton.focus();
    await moreButton.press('Enter');
    await page
      .getByRole('button', { name: /^(Help|帮助)$/ })
      .click();

    const dialog = page.getByRole('dialog', {
      name: /Help & Privacy|帮助与隐私/,
    });
    await expect(dialog).toBeVisible();

    const focusedInsideDialog = await dialog.evaluate(
      (element) => element.contains(document.activeElement),
    );
    expect(focusedInsideDialog).toBe(true);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(moreButton).toBeFocused();
  });

  test('confirmation dialog traps focus and restores the reset button', async ({ page }) => {
    await page.goto('/?page=editor');

    const resetButton = page.getByRole('button', { name: /^(Reset current template|重置当前模板)$/ });
    await expect(resetButton).toBeVisible();
    await resetButton.focus();
    await resetButton.press('Enter');

    const dialog = page.getByRole('dialog', {
      name: /Reset current template|重置当前模板/,
    });
    await expect(dialog).toBeVisible();

    const focusedInsideDialog = await dialog.evaluate(
      (element) => element.contains(document.activeElement),
    );
    expect(focusedInsideDialog).toBe(true);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(resetButton).toBeFocused();
  });

  test('resume check behaves as a keyboard-managed dialog', async ({ page }) => {
    await page.goto('/?page=editor');

    const diagnosticButton = page.getByRole('button', {
      name: /^(Check|检查)$/,
    });
    await diagnosticButton.focus();
    await diagnosticButton.press('Enter');

    const dialog = page.getByRole('dialog', {
      name: /Resume Check|简历检查/,
    });
    await expect(dialog).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(diagnosticButton).toBeFocused();
  });

});


// The real phone-region select has enough localized options to exercise
// scrolling and collision handling; no production-only test fixture or native select.
async function openPhoneRegion(page: Page, language: 'en' | 'zh', theme: 'light' | 'dark', mobile: boolean) {
  await page.setViewportSize(mobile ? { width: 320, height: 568 } : { width: 1280, height: 800 });
  await page.addInitScript(({ language, theme }) => {
    localStorage.setItem('resume_ui_language', language);
    localStorage.setItem('resume_theme_mode', theme);
    localStorage.setItem('resume-onboarding-v1-complete', '1');
  }, { language, theme });
  await page.goto('/?page=editor');
  const root = page.locator('html');
  if (theme === 'dark') await expect(root).toHaveClass(/\bdark\b/);
  else await expect(root).not.toHaveClass(/\bdark\b/);
  const name = language === 'en' ? 'Country or region' : '国家或地区';
  const combo = page.getByRole('combobox', { name, exact: true });
  const listbox = page.getByRole('listbox', { name, exact: true });
  await expect(combo).toBeVisible();
  await combo.scrollIntoViewIfNeeded();
  return { combo, listbox, phone: page.locator('input[type="tel"]:visible').first() };
}

async function expectActiveOption(combo: Locator, listbox: Locator) {
  const active = listbox.locator('[role="option"][data-active="true"]');
  await expect(active).toHaveCount(1);
  const id = await active.getAttribute('id');
  expect(id).toBeTruthy();
  await expect(combo).toHaveAttribute('aria-activedescendant', id!);
  await expect(combo).toBeFocused();
  await expect(active).toBeEnabled();
  await expect.poll(() => active.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const scroll = element.closest('.workspace-scrollbar')!.getBoundingClientRect();
    return rect.top >= scroll.top - 1 && rect.bottom <= scroll.bottom + 1;
  })).toBe(true);
  return active;
}

async function expectMenuInViewport(listbox: Locator) {
  await expect(listbox).toBeVisible();
  await expect.poll(() => listbox.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const visual = window.visualViewport;
    const left = visual?.offsetLeft ?? 0;
    const top = visual?.offsetTop ?? 0;
    const right = left + (visual?.width ?? innerWidth);
    const bottom = top + (visual?.height ?? innerHeight);
    return rect.width > 0 && rect.height > 0
      && rect.left >= left - 1 && rect.right <= right + 1
      && rect.top >= top - 1 && rect.bottom <= bottom + 1;
  })).toBe(true);
}

for (const language of ['en', 'zh'] as const) {
  for (const theme of ['light', 'dark'] as const) {
    test('CustomSelect keyboard, selection and focus: ' + language + ' ' + theme + ' desktop', async ({ page }) => {
      const { combo, listbox, phone } = await openPhoneRegion(page, language, theme, false);
      const original = (await combo.innerText()).trim();
      await combo.focus();
      await combo.press('ArrowDown');
      await expect(combo).toHaveAttribute('aria-expanded', 'true');
      const listboxId = await listbox.getAttribute('id');
      expect(listboxId).toBeTruthy();
      await expect(combo).toHaveAttribute('aria-controls', listboxId!);
      await expectActiveOption(combo, listbox);
      await combo.press('Home');
      await expect(listbox.getByRole('option').first()).toHaveAttribute('data-active', 'true');
      await combo.press('ArrowDown');
      await expect(listbox.getByRole('option').nth(1)).toHaveAttribute('data-active', 'true');
      await combo.press('ArrowUp');
      await expect(listbox.getByRole('option').first()).toHaveAttribute('data-active', 'true');
      await combo.press('End');
      await expect(listbox.getByRole('option').last()).toHaveAttribute('data-active', 'true');
      await expectActiveOption(combo, listbox);
      await expectMenuInViewport(listbox);
      await page.setViewportSize({ width: 1180, height: 760 });
      await expectMenuInViewport(listbox);
      await combo.press('Escape');
      await expect(listbox).toHaveCount(0);
      await expect(combo).toBeFocused();
      await expect(combo).toHaveText(original);
      await expect(combo).toHaveAttribute('aria-expanded', 'false');

      // Navigation does not commit until Enter/Space, then focus remains on the trigger.
      await combo.press('Home');
      await combo.press('ArrowDown');
      const active = await expectActiveOption(combo, listbox);
      const choice = (await active.innerText()).trim();
      await combo.press(theme === 'dark' ? 'Space' : 'Enter');
      await expect(listbox).toHaveCount(0);
      await expect(combo).toContainText(choice);
      await expect(combo).toBeFocused();
      await combo.press('ArrowDown');
      await expect(listbox.getByRole('option', { selected: true })).toContainText(choice);
      await combo.press('Tab');
      await expect(listbox).toHaveCount(0);
      await expect(phone).toBeFocused();
      await phone.press('Shift+Tab');
      await expect(combo).toBeFocused();
      await combo.press('ArrowDown');
      await combo.press('Shift+Tab');
      await expect(listbox).toHaveCount(0);
      await expect(combo).not.toBeFocused();

      await combo.focus();
      await combo.press('ArrowDown');
      await phone.click();
      await expect(listbox).toHaveCount(0);
      await expect(phone).toBeFocused();
    });
  }
}

test.describe('CustomSelect touch viewport', () => {
  test.use({ hasTouch: true });
  for (const language of ['en', 'zh'] as const) {
    for (const theme of ['light', 'dark'] as const) {
      test('CustomSelect touch and scroll: ' + language + ' ' + theme + ' 320px', async ({ page }) => {
        const { combo, listbox, phone } = await openPhoneRegion(page, language, theme, true);
        await combo.tap();
        await expectMenuInViewport(listbox);
        const scroll = listbox.locator('.workspace-scrollbar');
        await expect.poll(() => scroll.evaluate(element => element.scrollHeight > element.clientHeight)).toBe(true);
        await scroll.evaluate(element => { element.scrollTop = element.scrollHeight; });
        await expect.poll(() => scroll.evaluate(element => element.scrollHeight - element.clientHeight - element.scrollTop)).toBeLessThanOrEqual(1);
        await expectMenuInViewport(listbox);
        const last = listbox.getByRole('option').last();
        const choice = (await last.innerText()).trim();
        await last.tap();
        await expect(listbox).toHaveCount(0);
        await expect(combo).toContainText(choice);
        await expect(combo).toBeFocused();
        await combo.tap();
        await expectMenuInViewport(listbox);
        await phone.tap();
        await expect(listbox).toHaveCount(0);
      });
    }
  }
});

test('CustomSelect Escape does not dismiss its containing profile dialog', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('resume_ui_language', 'en'));
  await page.goto('/?page=editor');
  await expect(page.locator('#editor-pane')).toBeVisible();
  await expect(page.locator('#resume-main-toolbar')).toBeVisible();
  await page.evaluate(() => window.dispatchEvent(new Event('pagevela:open-backup')));
  const hub = page.getByRole('dialog', { name: 'Resume Management' });
  await hub.getByRole('button', { name: 'New Profile' }).click();
  const dialog = page.getByRole('dialog', { name: 'Create New Resume Profile' });
  await dialog.getByRole('button', { name: /From Template/ }).click();
  const combo = dialog.getByRole('combobox', { name: 'Choose Template' });
  await combo.focus();
  await combo.press('ArrowDown');
  const listbox = page.getByRole('listbox', { name: 'Choose Template' });
  await expectMenuInViewport(listbox);
  await expectActiveOption(combo, listbox);
  await combo.press('Escape');
  await expect(listbox).toHaveCount(0);
  await expect(dialog).toBeVisible();
  await expect(combo).toBeFocused();
  await combo.press('End');
  await expectActiveOption(combo, listbox);
  await combo.press('Enter');
  await expect(listbox).toHaveCount(0);
  await expect(dialog).toBeVisible();
  await expect(combo).toBeFocused();
});
