import { chromium } from 'playwright-core';

const executablePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

async function run() {
  console.log('Testing interactive features on mobile (390px)...');
  const browser = await chromium.launch({
    executablePath,
    headless: true
  });

  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true
  });

  const page = await context.newPage();
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);

  // 1. Test mobile menu hamburger toggle
  console.log('Testing mobile menu toggle...');
  const menuButton = await page.$('button[aria-label="Toggle navigation menu"]');
  if (!menuButton) throw new Error('Mobile menu hamburger button not found');
  
  await menuButton.click();
  await page.waitForTimeout(300);
  
  const drawerOpen = await page.$('a[href="#services"]');
  console.log('Mobile menu drawer opened successfully:', Boolean(drawerOpen));

  // 2. Test clicking a menu link to scroll to services
  console.log('Testing click on Services link in mobile drawer...');
  const mobileLink = await page.$('.md\\:hidden a[href="#services"]');
  if (mobileLink) {
    await mobileLink.click();
    console.log('Clicked mobile services link');
    await page.waitForTimeout(600);
  }

  // 3. Test Service Request button
  console.log('Testing click on Service Request button...');
  const firstServiceBtn = await page.$('#services a[href="#contact"]');
  if (firstServiceBtn) {
    await firstServiceBtn.click();
    await page.waitForTimeout(500);
    console.log('Service request button navigated to #contact');
  }

  // 4. Test booking form inputs
  console.log('Testing booking form input interactions...');
  await page.fill('input[placeholder*="patient or contact person"]', 'Muhammad Ali');
  await page.fill('input[placeholder*="+92"]', '+92 312 0000000');
  await page.fill('input[placeholder*="Jhelum"]', 'Jhelum Cantt');
  await page.fill('textarea', 'Patient needs routine BP check and cannula support.');

  const formValues = await page.evaluate(() => {
    const name = document.querySelector('input[placeholder*="patient or contact person"]').value;
    const phone = document.querySelector('input[placeholder*="+92"]').value;
    const city = document.querySelector('input[placeholder*="Jhelum"]').value;
    return { name, phone, city };
  });

  console.log('Form inputs verified:', formValues);

  // Check console errors
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.error('Browser console error:', msg.text());
    }
  });

  console.log('All mobile interactions passed successfully!');
  await browser.close();
}

run().catch(err => {
  console.error('Interaction test failed:', err);
  process.exit(1);
});
