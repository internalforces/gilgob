import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { pagePath } from './helpers';

const homeUrl = pagePath('/');
const expectedState = process.env.GITHUB_EXPECT_STATE ?? 'ready';

test.skip(
  !process.env.GITHUB_EXPECT_STATE || expectedState === 'empty',
  'ready 또는 stale GitHub 캐시 fixture 상태를 명시한 검증에서만 실행합니다.',
);

test('fixture GitHub activity remains safe and accessible on desktop and mobile', async ({ page }, testInfo) => {
  for (const [name, viewport] of Object.entries({
    desktop: { width: 1280, height: 900 },
    mobile: { width: 390, height: 844 },
  })) {
    await page.setViewportSize(viewport);
    await page.goto(homeUrl, { waitUntil: 'networkidle' });
    const section = page.locator('[data-github-activity]');
    await expect(section).toHaveAttribute('data-state', expectedState);
    await section.locator('summary').click();
    await expect(section.getByRole('group', { name: /지난 1년 GitHub 기여 합계/ })).toBeAttached();
    await expect(section.locator('.contribution-calendar__day[role="img"]')).toHaveCount(0);
    await expect(section.getByRole('table', { name: '날짜별 GitHub 기여 횟수', includeHidden: true })).toBeAttached();
    await expect(section.getByRole('row', { name: '2026-08-20 2회', includeHidden: true })).toBeAttached();
    await expect(section.getByText('커밋 2개를 푸시했습니다')).toBeVisible();
    if (expectedState === 'stale') {
      await expect(section.locator('.recent-activity time').first()).not.toHaveText('방금 전');
    }
    if (name === 'desktop') {
      const calendarHeight = await section.locator('.contribution-calendar').evaluate((element) => (
        element.getBoundingClientRect().height
      ));
      const activityHeight = await section.locator('.recent-activity').evaluate((element) => (
        element.getBoundingClientRect().height
      ));
      expect(calendarHeight).toBeLessThan(activityHeight);
    }
    const eventUrls = await section.locator('.recent-activity a').evaluateAll((links) => (
      links.map((link) => (link as HTMLAnchorElement).href)
    ));
    expect(eventUrls.every((url) => new URL(url).origin === 'https://github.com')).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    const results = await new AxeBuilder({ page }).include('[data-github-activity]').analyze();
    expect(results.violations).toEqual([]);
    await section.screenshot({ path: testInfo.outputPath(`github-${expectedState}-${name}.png`) });
  }
});
