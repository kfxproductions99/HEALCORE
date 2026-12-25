import { chromium } from 'playwright-core';

async function main() {
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    headless: true
  });

  // Desktop
  const desktop = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await desktop.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  await desktop.waitForTimeout(2000);
  await desktop.click('button:has-text("Log In")');
  await desktop.waitForTimeout(600);
  await desktop.screenshot({ path: 'test-artifacts/login-modal-open-desktop.png' });
  await desktop.close();

  // Mobile
  const mobile = await browser.newPage({ viewport: { width: 375, height: 667 } });
  await mobile.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  await mobile.waitForTimeout(2000);
  await mobile.click('button:has-text("Log In")');
  await mobile.waitForTimeout(600);
  await mobile.screenshot({ path: 'test-artifacts/login-modal-open-mobile.png' });
  await mobile.close();

  await browser.close();
  console.log('Modal screenshots captured successfully');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
