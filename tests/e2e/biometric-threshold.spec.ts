import { expect, test } from '@playwright/test';
import { pagePath } from './helpers';

const article = pagePath('/knowledge/network/zero-knowledge-biometrics/');

test('keeps the same decisions in distance mode and includes the boundary score', async ({ page }) => {
  await page.goto(article);
  const simulator = page.getByRole('region', { name: '생체인식 임계값 시뮬레이터' });
  await simulator.scrollIntoViewIfNeeded();
  const slider = simulator.getByRole('slider', { name: '임계값' });
  const counts = simulator.locator('dd');
  await expect(slider).toHaveValue('60');
  await expect(counts).toHaveText(['2/20 (10%)', '2/20 (10%)']);

  await slider.press('ArrowRight');
  await expect(counts).toHaveText(['0/20 (0%)', '8/20 (40%)']);
  await simulator.getByLabel('점수 방식').selectOption('distance');
  await expect(slider).toHaveValue('39');
  await expect(counts).toHaveText(['0/20 (0%)', '8/20 (40%)']);

  await slider.press('ArrowRight');
  await expect(slider).toHaveValue('40');
  await expect(counts).toHaveText(['2/20 (10%)', '2/20 (10%)']);
});
