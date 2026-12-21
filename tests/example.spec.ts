import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
})

test('locator', async ({ page }) => {
  await page.locator('h1', { hasText: 'Do more!' }).highlight();
  await page.locator('div.row', { hasNot: page.locator('.icon-facebook') }).highlight();
})

test('getByRole', async ({ page }) => {
  await page.getByRole('heading', { name: 'Do more!' }).highlight();
})

test('getByText', async ({ page }) => {
  await page.getByText('Guest', { exact: false }).highlight();
})

test('locator.locator', async ({ page }) => {
  await page.locator('nav').locator('button').highlight();
})


test('locator.or', async ({ page }) => {
  await page.locator('nav').or(page.locator('h1')).highlight();
})

test.describe('Multiple Elements', () => {
  test('first, last, nth', async ({ page }) => {
    await page.locator('.socials_icon').first().highlight();
    await page.locator('.socials_icon').last().highlight();
    await page.locator('.socials_icon').nth(2).highlight();
  })

  test('all(), count()', async ({ page }) => {
    const buttons = page.locator('button');

    for (const button of await buttons.all()) {
      console.log((await button.innerText()));
    }

    console.log(await buttons.count());
  })
})