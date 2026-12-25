import { chromium } from 'playwright-core';

const widths = [360, 375, 390, 414, 430, 768, 1024];
const executablePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

async function run() {
  console.log('Starting comprehensive verification audit across viewports...');
  const browser = await chromium.launch({
    executablePath,
    headless: true
  });

  const results = [];

  for (const width of widths) {
    const isMobile = width < 768;
    const context = await browser.newContext({
      viewport: { width, height: 844 },
      isMobile,
      hasTouch: isMobile
    });

    const page = await context.newPage();
    await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2500);

    const audit = await page.evaluate((isMobile) => {
      const docWidth = document.documentElement.clientWidth;
      const scrollWidth = document.documentElement.scrollWidth;
      const bodyScrollWidth = document.body.scrollWidth;
      const hasHorizontalScroll = scrollWidth > docWidth || bodyScrollWidth > docWidth;

      // 1. Verify "Why Choose HealCore" section
      const whyChooseSection = document.querySelector('#why-choose-us');
      const whyCards = document.querySelectorAll('#why-choose-us .grid > div');
      const whyCardCount = whyCards.length;

      let whyCardsIn2x2 = false;
      let whyCardWidths = [];
      if (whyCardCount === 4) {
        const rects = Array.from(whyCards).map(c => c.getBoundingClientRect());
        whyCardWidths = rects.map(r => Math.round(r.width));
        // Check if Row 1 has 2 cards and Row 2 has 2 cards
        const row1Diff = Math.abs(rects[0].top - rects[1].top);
        const row2Diff = Math.abs(rects[2].top - rects[3].top);
        const row1And2Diff = rects[2].top - rects[0].top;
        if (isMobile) {
          whyCardsIn2x2 = row1Diff < 8 && row2Diff < 8 && row1And2Diff > 20;
        } else {
          // On desktop (4 cols), all 4 are on the same row
          const allSameRow = rects.every(r => Math.abs(r.top - rects[0].top) < 8);
          whyCardsIn2x2 = allSameRow;
        }
      }

      // 2. Verify "How It Works" is completely absent
      const howItWorksSection = document.querySelector('#how-it-works');
      const howItWorksHeading = Array.from(document.querySelectorAll('h2, h3')).find(h => 
        h.textContent.toLowerCase().includes('how it works')
      );
      const howItWorksPresent = Boolean(howItWorksSection || howItWorksHeading);

      // 3. Verify unwanted Care Dispatch card is completely absent
      const bodyText = document.body.innerText;
      const dispatchPresent = bodyText.includes('CARE DISPATCH') || bodyText.includes('HEALCORE DISPATCH');

      // 4. Verify Floating WhatsApp Button
      const waButton = document.querySelector('a[aria-label="Contact us on WhatsApp"]');
      let waStatus = null;
      if (waButton) {
        const waContainer = waButton.closest('.fixed');
        const waStyle = window.getComputedStyle(waContainer || waButton);
        const rect = waButton.getBoundingClientRect();
        waStatus = {
          exists: true,
          position: waStyle.position,
          href: waButton.href,
          ariaLabel: waButton.getAttribute('aria-label'),
          visible: rect.width > 0 && rect.height > 0,
          bottomRight: rect.right > docWidth - 80 && rect.bottom > 600
        };
      }

      // 5. Test scroll behavior for floating WhatsApp button
      window.scrollTo(0, 1500);

      return {
        docWidth,
        scrollWidth,
        hasHorizontalScroll,
        whyCardCount,
        whyCardsIn2x2,
        whyCardWidths,
        howItWorksPresent,
        dispatchPresent,
        waStatus
      };
    }, isMobile);

    // Check after scrolling if WhatsApp button is still visible in viewport
    const waStillVisibleAfterScroll = await page.evaluate(() => {
      const waButton = document.querySelector('a[aria-label="Contact us on WhatsApp"]');
      if (!waButton) return false;
      const rect = waButton.getBoundingClientRect();
      const docHeight = window.innerHeight;
      const docWidth = window.innerWidth;
      return rect.top > 0 && rect.bottom <= docHeight && rect.right <= docWidth;
    });

    results.push({
      width,
      hasHorizontalScroll: audit.hasHorizontalScroll,
      whyCardCount: audit.whyCardCount,
      whyCardsIn2x2: audit.whyCardsIn2x2,
      howItWorksPresent: audit.howItWorksPresent,
      dispatchPresent: audit.dispatchPresent,
      waFixedAndVisible: audit.waStatus?.position === 'fixed' && audit.waStatus?.visible && waStillVisibleAfterScroll
    });

    console.log(`Width ${width}px -> Overflow: ${audit.hasHorizontalScroll}, WhyCards: ${audit.whyCardCount} (2x2: ${audit.whyCardsIn2x2}), HowItWorksGone: ${!audit.howItWorksPresent}, DispatchGone: ${!audit.dispatchPresent}, WAFloating: ${audit.waStatus?.position === 'fixed' && waStillVisibleAfterScroll}`);

    await context.close();
  }

  await browser.close();

  console.log('\n--- VERIFICATION AUDIT COMPLETE ---');
  console.log(JSON.stringify(results, null, 2));
}

run().catch(err => {
  console.error('Audit failed:', err);
  process.exit(1);
});
