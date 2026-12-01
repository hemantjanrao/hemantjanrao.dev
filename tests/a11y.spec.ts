import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('accessibility', () => {
  test('page has no WCAG 2.2 AA violations, including collapsed content', async ({ page }) => {
    await page.goto('/');
    // Case studies live in <details>; open them so axe scans the hidden content too.
    await page.locator('details').evaluateAll((els) => els.forEach((d) => ((d as HTMLDetailsElement).open = true)));

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze();

    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  });

  test('every coverage-explorer layer passes axe once shown', async ({ page }) => {
    await page.goto('/');
    for (const layer of ['browser', 'api', 'ai']) {
      await page.locator(`[data-layer="${layer}"]`).click();
      const results = await new AxeBuilder({ page }).include('.console').analyze();
      expect(results.violations, `layer ${layer}`).toEqual([]);
    }
  });

  test('interactive elements meet the 44px target size', async ({ page }) => {
    await page.goto('/');
    const tooSmall = await page.locator('a:visible, button:visible, summary:visible').evaluateAll((els) =>
      els
        .filter((el) => !el.classList.contains('skip'))
        .map((el) => ({ el, r: el.getBoundingClientRect() }))
        .filter(({ el, r }) => r.height < 44 && !el.closest('p, figcaption')) // inline text links are exempt (WCAG 2.5.8)
        .map(({ el, r }) => `${el.textContent?.trim()} (${Math.round(r.height)}px)`),
    );
    expect(tooSmall).toEqual([]);
  });

  test('skip link moves focus to main content', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
  });
});
