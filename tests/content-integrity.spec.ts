import { test, expect } from '@playwright/test';
import { readCvText, readCvLinks, normalise } from './helpers/cv-text';

/**
 * Content integrity: every headline number on the site must also be backed by the CV.
 * Recruiters cross-check portfolio and CV; a mismatch (say, "−87%" on the site and "80%" in the PDF)
 * hurts credibility more than any layout bug. This test catches the drift when one of them is edited.
 */
type Claim = {
  /** Human-readable name shown in the test report. */
  label: string;
  /** How the claim appears in the visible page text (after normalise()). */
  site: RegExp;
  /** How the same fact appears in the CV text (after normalise()). */
  cv: RegExp;
};

// TODO(Hemant): define which claims are canonical and must stay in sync between site and CV.
// Candidates on the page today: 14 years · 36 → 10 defects a year · 10 → 2 critical issues a quarter
// · 30 evaluation cases · about 200 API tests · 2 h → 45 min regression.
// Note the formats differ: the site says "36 → 10", the CV says "36 to 10 a year".
const CLAIMS: Claim[] = [];

test.describe('content integrity', () => {
  // Content doesn't depend on viewport, so check it once.
  test.beforeEach(({}, testInfo) => test.skip(testInfo.project.name !== 'desktop', 'content check runs once'));

  test('headline claims on the site are backed by the CV', async ({ page }) => {
    test.skip(CLAIMS.length === 0, 'No claims defined yet — fill in CLAIMS');

    await page.goto('/');
    // Include collapsed case-study text: those numbers are claims too.
    await page.locator('details').evaluateAll((els) => els.forEach((d) => ((d as HTMLDetailsElement).open = true)));
    const siteText = normalise(await page.locator('main').innerText());
    const cvText = await readCvText();

    for (const claim of CLAIMS) {
      expect.soft(siteText, `site: ${claim.label}`).toMatch(claim.site);
      expect.soft(cvText, `CV: ${claim.label}`).toMatch(claim.cv);
    }
  });

  test('CV contact links match the site profiles', async ({ page }) => {
    await page.goto('/');
    const sameAs: string[] = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText()).sameAs;
    const cvLinks = await readCvLinks();
    for (const profile of sameAs) expect(cvLinks, profile).toContain(profile);
  });

  test('CV shows the canonical LinkedIn handle', async () => {
    // Known issue (Nov 2026): the CV source prints "hemantjanrao-a06b7932" (no hyphen); the clickable link was patched.
    // test.fail() keeps CI green while the bug is open, and turns red once the text is fixed — then delete this line.
    test.fail();
    expect(await readCvText()).toContain('linkedin.com/in/hemant-janrao-a06b7932');
  });
});
