const {test,expect} = require('@playwright/test');

test('First Playwright Test', async ({browser})=>
{
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://www.google.co.in/");
  console.log(await page.title());
  await expect(page).toHaveTitle("Google");

});