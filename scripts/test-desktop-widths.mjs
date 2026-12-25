import { chromium } from 'playwright-core';

const desktopWidths = [768, 1024, 1440];
const executablePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

async function run() {
  console.log('Testing tablet and desktop viewports...');
  const browser = await chromium.launch({
    executablePath,
    headless: true
  });

  for (const width of desktopWidths) {
    const context = await browser.newContext({
      viewport: { width, height: 900 }
    });

    const page = await context.newPage();
    await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);

    const data = await page.evaluate(() => {
      const docWidth = document.documentElement.clientWidth;
      const scrollWidth = document.documentElement.scrollWidth;
      const serviceCards = document.querySelectorAll('#services .grid > div');
      const tops = Array.from(serviceCards).slice(0, 4).map(c => Math.round(c.getBoundingClientRect().top));
      const firstRowSameTop = tops.length > 0 && tops.every(t => Math.abs(t - tops[0]) < 10);

      return {
        docWidth,
        scrollWidth,
        hasHorizontalScroll: scrollWidth > docWidth,
        cardCount: serviceCards.length,
        first4OnSameRow: firstRowSameTop,
        firstRowTops: tops
      };
    });

    console.log(`Width ${width}px -> Doc: ${data.docWidth}px, Scroll: ${data.scrollWidth}px, Overflow: ${data.hasHorizontalScroll}, First 4 cards aligned: ${data.first4OnSameRow}`);
    await context.close();
  }

  await browser.close();
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
