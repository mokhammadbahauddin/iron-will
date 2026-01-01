const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 400, height: 850 });

  // Add a delay and retry mechanism for resilience
  let connected = false;
  for (let i = 0; i < 5; i++) {
    try {
      await page.goto('http://localhost:8081');
      connected = true;
      break;
    } catch (e) {
      console.log(`Connection attempt ${i + 1} failed. Retrying in 5 seconds...`);
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }

  if (!connected) {
    console.error('Failed to connect to the server after multiple attempts.');
    await browser.close();
    process.exit(1);
  }

  await page.waitForSelector('text=BASE', { timeout: 30000 }); // Increased timeout
  await page.screenshot({ path: 'screenshot.png' });
  await browser.close();
})();
