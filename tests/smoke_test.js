const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  for (const width of [360, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto('http://localhost:8080');
    await page.waitForTimeout(2000);
    // Basic checks
    const title = await page.title();
    const navBtns = await page.locator('.nav-btn').count();
    const mapVisible = await page.locator('#map').isVisible();
    // Interaction checks
    await page.click('[data-section="contact"]');
    const contactVisible = await page.locator('#contact-section').isVisible();
    await page.click('[data-section="phrases"]');
    const phrasesVisible = await page.locator('#phrases-section').isVisible();
    await page.click('[data-section="docs"]');
    const docsVisible = await page.locator('#docs-section').isVisible();
    await page.click('[data-section="map"]');
    await page.waitForTimeout(1000);
    const markers = await page.locator('.leaflet-marker-icon').count();
    console.log(`${width}px | title="${title}" nav=${navBtns} map=${mapVisible} contact=${contactVisible} phrases=${phrasesVisible} docs=${docsVisible} markers=${markers} errors=${errors.length}`);
    if (errors.length) console.log('  JS errors:', errors.join('; '));
    await page.close();
  }
  await browser.close();
})();
