// @ts-check
const { chromium } = require('@playwright/test');
const path = require('path');

/**
 * Global Setup — dijalankan SATU KALI sebelum semua test.
 * Login dengan standard_user dan simpan session ke auth.json (storageState).
 * Test lain yang membutuhkan login akan reuse session ini secara otomatis.
 */
async function globalSetup() {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://www.saucedemo.com/');

    // Login dengan standard_user
    await page.locator('#user-name').fill(process.env.STANDARD_USER || 'standard_user');
    await page.locator('#password').fill(process.env.PASSWORD || 'secret_sauce');
    await page.locator('#login-button').click();

    // Pastikan login berhasil
    await page.waitForURL(/.*inventory\.html/);

    // Simpan session (cookies + localStorage) ke file
    const authFilePath = path.join(__dirname, 'fixtures', 'auth.json');
    await context.storageState({ path: authFilePath });

    console.log('✅ Global setup complete — auth session saved to tests/fixtures/auth.json');

    await browser.close();
}

module.exports = globalSetup;
