import { chromium } from 'playwright-core';

const widths = [320, 360, 375, 390, 414, 430];
const executablePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

async function run() {
  console.log('Launching Edge for mobile responsive audit...');
  const browser = await chromium.launch({
    executablePath,
    headless: true
  });

  const results = [];

  for (const width of widths) {
    const context = await browser.newContext({
      viewport: { width, height: 844 },
      isMobile: true,
      hasTouch: true
    });

    const page = await context.newPage();
    await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });

    // Wait for preloader to complete
    await page.waitForTimeout(2500);

    const overflowData = await page.evaluate(() => {
      const docWidth = document.documentElement.clientWidth;
      const scrollWidth = document.documentElement.scrollWidth;
      const bodyScrollWidth = document.body.scrollWidth;
      const hasHorizontalScroll = scrollWidth > docWidth || bodyScrollWidth > docWidth;

      // Check service cards count per row in mobile
      const serviceCards = document.querySelectorAll('#services .grid > div');
      let cardWidths = [];
      let cardTops = [];
      if (serviceCards.length >= 2) {
        const rect0 = serviceCards[0].getBoundingClientRect();
        const rect1 = serviceCards[1].getBoundingClientRect();
        cardWidths = [Math.round(rect0.width), Math.round(rect1.width)];
        cardTops = [Math.round(rect0.top), Math.round(rect1.top)];
      }

      // Check personal photo existence
      const allImages = Array.from(document.querySelectorAll('img')).map(img => ({
        src: img.src,
        alt: img.alt
      }));
      const personalPhotos = allImages.filter(img => 
        img.src.includes('my-picture') || 
        img.src.includes('picture.jpeg') || 
        img.alt.toLowerCase().includes('khurram') || 
        img.alt.toLowerCase().includes('ceo')
      );

      return {
        docWidth,
        scrollWidth,
        bodyScrollWidth,
        hasHorizontalScroll,
        cardCount: serviceCards.length,
        cardWidths,
        cardTops,
        cardsOnSameRow: cardTops.length === 2 && Math.abs(cardTops[0] - cardTops[1]) < 10,
        personalPhotoCount: personalPhotos.length,
        personalPhotos
      };
    });

    // Check if right swipe causes horizontal scroll
    await page.evaluate(() => {
      window.scrollTo(1000, 0);
    });
    const scrolledX = await page.evaluate(() => window.scrollX);

    results.push({
      width,
      docWidth: overflowData.docWidth,
      scrollWidth: overflowData.scrollWidth,
      hasHorizontalScroll: overflowData.hasHorizontalScroll,
      scrolledX,
      cardsOnSameRow: overflowData.cardsOnSameRow,
      cardWidths: overflowData.cardWidths,
      personalPhotoCount: overflowData.personalPhotoCount
    });

    console.log(`Width ${width}px -> Doc: ${overflowData.docWidth}px, Scroll: ${overflowData.scrollWidth}px, Overflow: ${overflowData.hasHorizontalScroll}, ScrolledX: ${scrolledX}px, 2-Cards/Row: ${overflowData.cardsOnSameRow}, PersonalPhotos: ${overflowData.personalPhotoCount}`);

    await context.close();
  }

  await browser.close();

  console.log('\n--- AUDIT SUMMARY ---');
  console.log(JSON.stringify(results, null, 2));
}

run().catch(err => {
  console.error('Test run failed:', err);
  process.exit(1);
});
