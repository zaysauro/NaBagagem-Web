import { test, expect } from '@playwright/test';
test('visitor goes from home to an itinerary and signup keeps the way back', async ({ page }) => {
 await page.goto('/');
 await page.getByRole('link', { name: 'Ver roteiros' }).click();
 await page.getByRole('button', { name: 'Praia' }).click();
 await expect(page.getByRole('heading', { name: 'Paris' })).toBeHidden();
 await page.getByRole('link', { name: /Salvador/ }).click();
 await expect(page.getByRole('heading', { level: 1 })).toHaveText('Salvador em 4 dias');
 await page.getByRole('button', { name: 'Usar este roteiro' }).click();
 await expect(page).toHaveURL(/\/cadastro\?next=%2Froteiros%2Fsalvador%23usar/);
 await expect(page.getByRole('link', { name: 'Entrar', exact: true })).toHaveAttribute('href', '/login?next=%2Froteiros%2Fsalvador%23usar');
});
test('passport persists, produces a shareable link and greets the friend who opens it', async ({ page, browser }) => {
 await page.goto('/passaporte');
 await page.getByRole('button', { name: 'Brasil' }).click();
 await page.getByRole('searchbox').fill('japao');
 await page.getByRole('button', { name: 'Japão' }).click();
 await expect(page.getByRole('complementary', { name: 'Seu resultado' })).toContainText('2');
 await expect(page.getByRole('link', { name: 'Imagem para Stories' })).toHaveAttribute('href', '/og?t=passaporte&p=BRJP&f=story');
 await page.reload();
 await expect(page.getByRole('button', { name: 'Brasil' })).toHaveAttribute('aria-pressed', 'true');
 const friend = await (await browser.newContext()).newPage();
 await friend.goto('http://localhost:3017/passaporte?p=BRJP');
 await expect(friend.getByText('Este passaporte tem 2 países')).toBeVisible();
 await expect(friend).toHaveTitle(/Já visitei 2 países/);
});
test('quiz ends on a shareable destination', async ({ page }) => {
 await page.goto('/quiz');
 for (const label of ['Ouvindo o mar', 'Roupa de banho', 'Ficar pelo Brasil', 'Uma semana inteira', 'O quanto descansou']) await page.getByRole('button', { name: label }).click();
 await expect(page).toHaveURL(/\/quiz\/fernando-de-noronha/);
});
test('public pages carry unique metadata, valid JSON-LD and working share images', async ({ request }) => {
 const titles = new Set();
 for (const path of ['/', '/roteiros', '/roteiros/japao', '/passaporte', '/quiz', '/descoberta', '/creditos']) {
  const html = await (await request.get(path)).text();
  titles.add(html.match(/<title>([^<]+)/)![1]);
  expect((html.match(/<h1/g) || []).length, path).toBe(1);
  expect(html, path).toContain('rel="canonical"');
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) JSON.parse(json);
  const image = html.match(/property="og:image" content="([^"]+)"/)![1].replaceAll('&amp;', '&');
  const r = await request.get(new URL(image).pathname + new URL(image).search);
  expect(r.headers()['content-type'], path).toBe('image/png');
 }
 expect(titles.size).toBe(7);
 expect((await request.get('/roteiros/nao-existe')).status()).toBe(404);
 expect((await request.get('/viagem/nao-existe')).status()).toBe(404);
 const map = await (await request.get('/sitemap.xml')).text();
 expect(map).toContain('/roteiros/japao'); expect(map).not.toContain('&s=');
 expect((await request.post('/api/trips/from-roteiro', { data: { slug: 'roma' } })).status()).toBe(401);
});
test('legal drafts, account deletion and moderation stay guarded', async ({ page, request }) => {
 for (const [path, title] of [['/privacidade', 'Política de privacidade'], ['/termos', 'Termos de uso']]) {
  await page.goto(path);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
 }
 await page.goto('/cadastro');
 await expect(page.getByRole('link', { name: 'política de privacidade' })).toHaveAttribute('href', '/privacidade');
 expect((await request.post('/api/profile/delete', { data: { password: 'x' } })).status()).toBe(401);
 expect((await request.post('/api/moderation', { data: { action: 'remove' } })).status()).toBe(401);
});

test('as fotos carregam e trazem autor e licença', async ({ page }) => {
 await page.goto('/roteiros/lisboa-e-porto');
 const photos = page.locator('main figure img');
 expect(await photos.count()).toBe(8);
 for (const img of await photos.all()) {
  await img.scrollIntoViewIfNeeded();
  await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(100);
 }
 await expect(page.locator('main figure').getByRole('link', { name: /CC|Domínio/ }).first()).toBeVisible();
});
