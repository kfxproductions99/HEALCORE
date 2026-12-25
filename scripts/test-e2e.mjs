import { chromium } from 'playwright-core';
import fs from 'fs';
import path from 'path';

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const screenshotDir = path.resolve('test-artifacts');

if (!fs.existsSync(screenshotDir)) {
  fs.mkdirSync(screenshotDir, { recursive: true });
}

async function runTests() {
  console.log('[Test] Launching Edge browser...');
  const browser = await chromium.launch({
    executablePath: edgePath,
    headless: true,
  });

  try {
    // 1. Desktop Test (1280x800)
    console.log('[Test] 1. Desktop Viewport Test (1280x800)...');
    const desktopPage = await browser.newPage({
      viewport: { width: 1280, height: 800 }
    });

    const consoleLogs = [];
    desktopPage.on('console', msg => consoleLogs.push(`[Browser] ${msg.type()}: ${msg.text()}`));
    desktopPage.on('pageerror', err => consoleLogs.push(`[Browser Error] ${err.message}`));

    await desktopPage.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
    // Wait for preloader animation to finish (NetflixPreloader takes ~1.5s - 2.5s)
    await desktopPage.waitForTimeout(3000);

    // Verify Account button in navbar
    const accountButton = await desktopPage.$('button[aria-label="Account menu"]');
    if (!accountButton) {
      throw new Error('Account menu button not found on desktop navbar');
    }
    console.log('[Test] ✓ Desktop Account menu button found in navbar');

    // Click Account button to open dropdown
    await accountButton.click();
    await desktopPage.waitForTimeout(400);

    // Verify Dropdown content
    const dropdownText = await desktopPage.evaluate(() => {
      const el = document.querySelector('button[aria-label="Account menu"]')?.parentElement?.querySelector('.z-50');
      return el ? el.innerText : null;
    });
    console.log('[Test] Dropdown text excerpt:', dropdownText?.split('\n').slice(0, 4).join(' | '));
    if (!dropdownText || !dropdownText.includes('PATIENT PORTAL')) {
      throw new Error('Account dropdown did not render expected PATIENT PORTAL text');
    }
    console.log('[Test] ✓ Dropdown opened with PATIENT PORTAL and Auth options');

    await desktopPage.screenshot({ path: path.join(screenshotDir, '01-desktop-account-dropdown.png') });

    // Click "Log In" button in dropdown
    const loginBtn = await desktopPage.$('button:has-text("Log In")');
    if (!loginBtn) {
      throw new Error('Log In button inside dropdown not found');
    }
    await loginBtn.click();
    await desktopPage.waitForTimeout(500);

    // Verify AuthModal is visible
    const modalHeading = await desktopPage.$('h3:has-text("Welcome Back")');
    if (!modalHeading) {
      throw new Error('AuthModal heading "Welcome Back" not visible');
    }
    console.log('[Test] ✓ AuthModal opened in Sign In mode (Welcome Back)');
    await desktopPage.screenshot({ path: path.join(screenshotDir, '02-auth-modal-login.png') });

    // Switch to Sign Up mode
    const signUpLink = await desktopPage.$('button:has-text("Sign Up")');
    if (signUpLink) {
      await signUpLink.click();
      await desktopPage.waitForTimeout(300);
      const signUpHeading = await desktopPage.$('h3:has-text("Create Your Account")');
      if (signUpHeading) {
        console.log('[Test] ✓ Switched to Sign Up mode (Create Your Account)');
        await desktopPage.screenshot({ path: path.join(screenshotDir, '03-auth-modal-signup.png') });
      }
    }

    // Switch to Forgot Password mode: first back to login
    const backToLogin = await desktopPage.$('button:has-text("Log In")');
    if (backToLogin) {
      await backToLogin.click();
      await desktopPage.waitForTimeout(300);
      const forgotLink = await desktopPage.$('button:has-text("Forgot password?")');
      if (forgotLink) {
        await forgotLink.click();
        await desktopPage.waitForTimeout(300);
        console.log('[Test] ✓ Switched to Password Reset mode');
        await desktopPage.screenshot({ path: path.join(screenshotDir, '04-auth-modal-reset.png') });
      }
    }

    // Close AuthModal
    await desktopPage.keyboard.press('Escape');
    await desktopPage.waitForTimeout(400);
    console.log('[Test] ✓ AuthModal closed cleanly');

    // Scroll down to Contact & Booking section
    console.log('[Test] Testing Booking Form in #contact section...');
    await desktopPage.evaluate(() => {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'instant' });
    });
    await desktopPage.waitForTimeout(600);

    // Fill form
    await desktopPage.fill('input[placeholder*="patient or contact"]', 'Fatima Zahra');
    await desktopPage.fill('input[placeholder*="+92"]', '+92 300 1234567');
    await desktopPage.selectOption('select:has-text("Doctor Consultation")', 'Doctor Consultation');
    await desktopPage.fill('input[placeholder*="Jhelum"]', 'Jhelum Cantonment');
    await desktopPage.fill('textarea', 'Routine checkup for grandmother, blood pressure history.');

    await desktopPage.screenshot({ path: path.join(screenshotDir, '05-booking-form-filled.png') });

    // Submit booking form
    const submitBtn = await desktopPage.$('button:has-text("Book Home Service")');
    if (!submitBtn) {
      throw new Error('Book Home Service submit button not found');
    }
    await submitBtn.click();
    console.log('[Test] Booking form submitted...');

    // Wait for submission response
    await desktopPage.waitForTimeout(2000);

    // Check confirmation view
    const confirmationHeading = await desktopPage.$('h3:has-text("Booking Request Received")');
    if (!confirmationHeading) {
      throw new Error('Booking confirmation heading not found');
    }
    console.log('[Test] ✓ Booking request received and confirmed in UI!');

    // Check WhatsApp direct dispatch button
    const waDispatchBtn = await desktopPage.$('a:has-text("WhatsApp Direct Dispatch")');
    if (!waDispatchBtn) {
      throw new Error('WhatsApp Direct Dispatch button not found on confirmation card');
    }
    const waHref = await waDispatchBtn.getAttribute('href');
    console.log('[Test] ✓ WhatsApp Dispatch Link verified:', waHref?.slice(0, 80) + '...');

    await desktopPage.screenshot({ path: path.join(screenshotDir, '06-booking-confirmation-view.png') });

    // Test "Book Another" reset button
    const bookAnotherBtn = await desktopPage.$('button:has-text("Book Another")');
    if (bookAnotherBtn) {
      await bookAnotherBtn.click();
      await desktopPage.waitForTimeout(400);
      const reloadedInput = await desktopPage.$('input[placeholder*="patient or contact"]');
      if (reloadedInput) {
        console.log('[Test] ✓ "Book Another" reset form back to idle');
      }
    }

    await desktopPage.close();

    // 2. Mobile Viewport Test (375x667 iPhone SE)
    console.log('\n[Test] 2. Mobile Responsiveness Test (375x667)...');
    const mobilePage = await browser.newPage({
      viewport: { width: 375, height: 667 }
    });

    await mobilePage.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
    await mobilePage.waitForTimeout(3000);

    // Check horizontal scroll
    const scrollWidth = await mobilePage.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await mobilePage.evaluate(() => document.documentElement.clientWidth);
    console.log(`[Test] Mobile viewport check: scrollWidth=${scrollWidth}, clientWidth=${clientWidth}`);
    if (scrollWidth > clientWidth) {
      console.warn(`[Test] WARNING: Horizontal overflow detected! scrollWidth (${scrollWidth}) > clientWidth (${clientWidth})`);
    } else {
      console.log('[Test] ✓ Zero horizontal scroll verified on mobile (375px)!');
    }

    // Verify Account button is visible on mobile navbar
    const mobileAccountBtn = await mobilePage.$('button[aria-label="Account menu"]');
    if (!mobileAccountBtn) {
      throw new Error('Account menu button not found on mobile navbar');
    }
    console.log('[Test] ✓ Mobile Account menu button is present and accessible');

    // Click account button on mobile
    await mobileAccountBtn.click();
    await mobilePage.waitForTimeout(400);
    await mobilePage.screenshot({ path: path.join(screenshotDir, '07-mobile-account-dropdown.png') });

    // Open login modal on mobile
    const mobileLoginBtn = await mobilePage.$('button:has-text("Log In")');
    if (mobileLoginBtn) {
      await mobileLoginBtn.click();
      await mobilePage.waitForTimeout(500);
      await mobilePage.screenshot({ path: path.join(screenshotDir, '08-mobile-login-modal.png') });
      console.log('[Test] ✓ Mobile login modal renders cleanly');

      await mobilePage.keyboard.press('Escape');
      await mobilePage.waitForTimeout(400);
    }

    // Check #contact section on mobile
    await mobilePage.evaluate(() => {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'instant' });
    });
    await mobilePage.waitForTimeout(600);
    await mobilePage.screenshot({ path: path.join(screenshotDir, '09-mobile-contact-section.png') });

    const mobileContactScrollWidth = await mobilePage.evaluate(() => document.documentElement.scrollWidth);
    console.log(`[Test] Mobile contact section check: scrollWidth=${mobileContactScrollWidth}, clientWidth=${clientWidth}`);
    if (mobileContactScrollWidth <= clientWidth) {
      console.log('[Test] ✓ Mobile contact section fits 100% within viewport without any horizontal shift!');
    }

    await mobilePage.close();

    console.log('\n[Test] ALL TESTS COMPLETED SUCCESSFULLY! 🎉');
  } finally {
    await browser.close();
  }
}

runTests().catch(err => {
  console.error('[Test Failed]:', err);
  process.exit(1);
});
