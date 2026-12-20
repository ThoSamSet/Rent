// @ts-check
const { test, expect } = require('@playwright/test');

test('trang chủ hiện đủ các phần', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText('Cùng đi. Cùng chill.');
  await expect(page.getByRole('link', { name: 'Liên hệ' })).toHaveAttribute('href', 'https://m.me/campnhatho');
  for (const title of ['Bãi cắm trại', 'Lều – The Shelter', 'Chậm lại một đêm.', 'Không gian sinh hoạt', 'Lửa trại', 'Bàn bếp']) {
    await expect(page.getByRole('heading', { name: title })).toBeAttached();
  }
  for (const name of ['Facebook', 'Instagram', 'TikTok', 'YouTube']) {
    await expect(page.getByRole('link', { name })).toHaveAttribute('target', '_blank');
  }
  await expect(page.locator('img:not([alt])')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('link trang cũ chuyển về trang chủ', async ({ page }) => {
  await page.goto('/pricing.html');
  await expect(page).toHaveURL(/\/$/);
});

test('giảm chuyển động: thẻ lật đứng ở lớp A', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.flip__layer--b')).toHaveCSS('opacity', '0');
  await expect(page.locator('.flip__dot--a')).toHaveCSS('opacity', '1');
  await expect(page.locator('.flip__dot--b')).toHaveCSS('opacity', '0.35');
});

test('trang Hỏi đáp: có nội dung, ẩn khỏi Google và trang chủ', async ({ page, request }) => {
  await page.goto('/faq');
  await expect(page.locator('h1')).toHaveText('Những điều hay được hỏi.');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  expect(await page.locator('.faq__item').count()).toBeGreaterThan(40);

  await page.getByLabel('Tìm câu hỏi').fill('dat coc');
  await expect(page.locator('.faq__item')).toHaveCount(1);
  await expect(page.locator('.faq__item')).toHaveAttribute('open', '');

  await page.goto('/');
  await expect(page.locator('a[href*="faq"]')).toHaveCount(0);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).not.toContain('faq');
});
