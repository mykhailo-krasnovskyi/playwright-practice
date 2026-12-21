import { test, expect } from '@playwright/test';

test.describe('Sign In tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.getByText('Sign In').click();
    })

    test('Successful Sign in with valid credentials', async ({ page }) => {
        await page.locator('#signinEmail').fill('michael.krasnovskyi+testUser1@gmail.com');
        await page.locator('#signinPassword').fill('ZSgeVQhuU3qkvlG');
        await page.locator('app-signin-modal .btn-primary').click();
        await expect(page.getByText('You have been successfully logged in')).toBeVisible();
        await expect(page).toHaveURL('https://qauto.forstudy.space/panel/garage');
        // const emptyMessageText = await page.locator('.panel-empty_message').innerText();
        // console.log(emptyMessageText);
        await expect(page).toHaveScreenshot('garagePage.png', { mask: [page.locator('[name="miles"]')] });
    })

    test('Sign in with invalid credentials', async ({ page }) => {
        await page.locator('#signinEmail').fill('michael.krasnovskyi+testtest@gmail.com');
        await page.locator('#signinPassword').fill('gsagsag@fsa');
        await page.locator('app-signin-modal .btn-primary').click();
        await expect(page.getByText('Wrong email or password')).toBeVisible();
        await expect(page.getByText('You have been successfully logged in')).not.toBeVisible();
        await expect(page).not.toHaveURL('https://qauto.forstudy.space/panel/garage');
    })

    test('Sign in with empty email', async ({ page }) => {
        await page.locator('#signinEmail').focus();
        await page.locator('#signinEmail').blur();
        await page.locator('#signinPassword').fill('gsagsag@fsa');
        await expect(page.getByText('Email required')).toBeVisible()
        await expect(page.locator('app-signin-modal .btn-primary')).toBeDisabled();
    })

    test('Sign in with empty password', async ({ page }) => {
        await page.locator('#signinPassword').focus();
        await page.locator('#signinPassword').blur();
        await page.locator('#signinEmail').fill('michael.krasnovskyi+testtest@gmail.com');
        await expect(page.getByText('Password required')).toBeVisible()
        await expect(page.locator('app-signin-modal .btn-primary')).toBeDisabled();
    })

    test('Redirecting to Registration form', async ({ page }) => {
        await page.getByRole('button', { name: 'Registration' }).click();
        await expect(page.locator('.modal-title', { hasText: 'Registration' })).toBeVisible();
    })
})