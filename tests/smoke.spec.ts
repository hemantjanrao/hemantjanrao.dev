import { test, expect } from '@playwright/test';

test.describe('smoke', () => {
  test('loads without console errors or failed requests', async ({ page }) => {
    const problems: string[] = [];
    page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`));
    page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
    page.on('requestfailed', (r) => problems.push(`failed: ${r.url()}`));
    page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()}: ${r.url()}`));

    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    expect(problems).toEqual([]);
  });

  test('hero states the positioning and primary actions', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Hemant Janrao/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Make AI testable.');

    const hero = page.locator('.hero');
    await expect(hero.getByRole('link', { name: /Email me/ })).toHaveAttribute('href', 'mailto:hemantjanrao@gmail.com');
    await expect(hero.getByRole('link', { name: /Download CV/ })).toHaveAttribute('download', '');
  });

  test('CV download is a real PDF', async ({ request }) => {
    const res = await request.get('/Hemant_Janrao_CV.pdf');
    expect(res.status()).toBe(200);
    expect((await res.body()).subarray(0, 5).toString()).toBe('%PDF-');
  });

  test('the web fonts in use all load', async ({ page }) => {
    await page.goto('/');
    const loaded = await page.evaluate(async () => {
      await document.fonts.ready;
      return [...document.fonts].filter((f) => f.family === 'Geist' && f.status === 'loaded').map((f) => f.weight);
    });
    expect(loaded.sort()).toEqual(['400', '500', '600']);
  });

  test('external links open safely in a new tab and say so', async ({ page }) => {
    await page.goto('/');
    const external = page.locator('a[href^="http"]');
    for (const link of await external.all()) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
    }
    // Profile links announce the new tab to screen-reader users.
    for (const link of await page.locator('.profiles a').all()) {
      await expect(link.locator('.sr-only')).toHaveText(/opens in a new tab/);
    }
  });

  test('in-page navigation targets exist', async ({ page }) => {
    await page.goto('/');
    for (const href of await page.locator('a[href^="#"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')!))) {
      await expect(page.locator(href), `target for ${href}`).toHaveCount(1);
    }
  });

  test('coverage explorer shows exactly one layer at a time', async ({ page }) => {
    await page.goto('/');
    const layers = { browser: '#layer-browser', api: '#layer-api', ai: '#layer-ai' } as const;

    for (const [layer, panel] of Object.entries(layers)) {
      const button = page.locator(`[data-layer="${layer}"]`);
      await button.click();
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator(panel)).toBeVisible();
      await expect(page.locator('.layer-detail:visible')).toHaveCount(1);
      await expect(page.locator('[data-layer][aria-pressed="true"]')).toHaveCount(1);
    }
  });

  test('without JavaScript, a coverage layer is still readable', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('#layer-api')).toBeVisible();
    await context.close();
  });

  test('structured data is valid JSON with the canonical profiles', async ({ page }) => {
    await page.goto('/');
    const data = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
    expect(data['@type']).toBe('Person');
    expect(data.sameAs).toContain('https://www.linkedin.com/in/hemant-janrao-a06b7932/');
  });

  test('page HTML never exposes a phone number', async ({ request }) => {
    const html = await (await request.get('/')).text();
    expect(html).not.toMatch(/\+49[\s\d]{8,}/);
  });

  test('outbound GitHub links resolve @external', async ({ page, request }) => {
    test.skip(!process.env.CHECK_EXTERNAL, 'set CHECK_EXTERNAL=1 to check live links');
    await page.goto('/');
    const urls = [...new Set(await page.locator('a[href^="https://github.com"]').evaluateAll((els) => els.map((e) => (e as HTMLAnchorElement).href)))];
    for (const url of urls) {
      expect((await request.get(url)).status(), url).toBe(200);
    }
  });
});
