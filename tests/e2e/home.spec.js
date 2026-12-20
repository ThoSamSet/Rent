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
  await expect(page.locator('h1')).toHaveText('Về Camp Nhà Thỏ');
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

test('trang Bãi cắm trại: đủ các phần, ô trang chủ dẫn sang', async ({ page, request }) => {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('/');
  await page.getByRole('link', { name: /Bãi cắm trại.*Khám phá/ }).click();
  await expect(page).toHaveURL(/\/campsites$/);

  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText('Bãi cắm trại');
  for (const title of ['Khu vực', 'Ven hồ', 'Cao nguyên', 'Rừng và suối', 'Vài từ nên biết']) {
    await expect(page.getByRole('heading', { name: title })).toBeAttached();
  }
  await expect(page.locator('.camp-word')).toHaveCount(6);
  await expect(page.locator('.photo')).toHaveCount(9);
  await expect(page.locator('.photo__mark')).toHaveCount(9);
  await expect(page.locator('.hero .photo__mark')).toHaveCount(0);
  await expect(page.locator('.camp-word__jp').first()).toHaveCSS('font-family', /Noto Sans JP/);
  await expect(page.getByRole('link', { name: 'Về trang chủ', exact: true })).toHaveAttribute('href', '/');
  await expect(page.locator('img:not([alt])')).toHaveCount(0);

  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('/campsites');
  expect(errors).toEqual([]);
});

test('trang Lều – The Shelter: đủ các phần, ô trang chủ dẫn sang, lưới ảnh kín', async ({ page, request }) => {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('/');
  await page.getByRole('link', { name: /Lều – The Shelter.*Khám phá/ }).click();
  await expect(page).toHaveURL(/\/the-shelter$/);

  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText('Lều – The Shelter');
  for (const title of ['Lều hai phòng', 'Tarp', 'Phòng ngủ', 'Ánh sáng và sưởi', 'Vài từ nên biết']) {
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeAttached();
  }
  await expect(page.locator('.camp-map')).toHaveCount(0);
  await expect(page.locator('.camp-kind__no').first()).toHaveText('01 · NGOẠI THẤT');
  await expect(page.locator('.camp-word')).toHaveCount(6);
  await expect(page.locator('.photo')).toHaveCount(11);
  await expect(page.locator('.photo__mark')).toHaveCount(11);
  await expect(page.locator('.hero .photo__mark')).toHaveCount(0);
  await expect(page.locator('.camp-word__jp').first()).toHaveCSS('font-family', /Noto Sans JP/);
  await expect(page.locator('img:not([alt])')).toHaveCount(0);

  // Lưới ảnh kín: 7 ảnh chiếm vừa đủ 12 ô (4 × 3 trên máy tính, 2 × 6 trên điện thoại).
  const fill = await page.locator('.camp-gallery__grid').evaluate((el) => {
    const style = getComputedStyle(el);
    return {
      cols: style.gridTemplateColumns.split(' ').length,
      rows: style.gridTemplateRows.split(' ').length,
    };
  });
  expect(fill.rows * fill.cols).toBe(12);

  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('/the-shelter');
  expect(errors).toEqual([]);
});

test('link cũ /bai-cam-trai chuyển sang /campsites', async ({ page }) => {
  await page.goto('/bai-cam-trai.html');
  await expect(page).toHaveURL(/\/campsites$/);
});

test('trang Điều khoản: có nội dung, ẩn khỏi Google và trang chủ', async ({ page, request }) => {
  await page.goto('/terms');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText('Điều khoản dịch vụ');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  expect(await page.locator('.terms__section').count()).toBeGreaterThan(8);
  await page.getByRole('link', { name: 'Đổi lịch và huỷ chuyến' }).click();
  await expect(page).toHaveURL(/#doi-huy$/);

  await page.goto('/');
  await expect(page.locator('a[href="/terms"]')).toHaveCount(0);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).not.toContain('/terms');
});
