const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });
  const page = await context.newPage();

  try {
    // Navigate to the mockup file
    const mockupPath = path.join(__dirname, 'mockup.html');
    await page.goto(`file:///${mockupPath.replace(/\\/g, '/')}`);

    console.log('✓ Loaded mockup.html');

    // Wait for the page to load
    await page.waitForTimeout(1000);

    // Click on "Accounting Patterns" nav item
    const accountingPatternsNav = page.locator('.nav-item[data-tooltip-name="Accounting Patterns"]');
    await accountingPatternsNav.click();

    console.log('✓ Clicked on Accounting Patterns');

    // Wait for the pattern to load
    await page.waitForTimeout(1000);

    // Check if the Accounting Entries section exists
    const accountingEntriesSection = page.locator('.detail-section:has-text("Accounting Entries")');
    const sectionExists = await accountingEntriesSection.count() > 0;
    console.log(`✓ Accounting Entries section exists: ${sectionExists}`);

    // Expand the Accounting Entries section if collapsed
    const sectionHeader = accountingEntriesSection.locator('.section-header');
    await sectionHeader.click();
    await page.waitForTimeout(500);

    // Get the table
    const table = accountingEntriesSection.locator('table.data-table');

    // Check table header
    const headers = await table.locator('thead th').allTextContents();
    console.log('✓ Table headers:', headers);

    // Check number of rows
    const rows = table.locator('tbody tr');
    const rowCount = await rows.count();
    console.log(`✓ Number of data rows: ${rowCount}`);

    // Check alternating row backgrounds
    console.log('\n=== Checking Alternating Row Colors ===');
    for (let i = 0; i < rowCount; i++) {
      const row = rows.nth(i);
      const bgColor = await row.evaluate(el => {
        return window.getComputedStyle(el).backgroundColor;
      });
      const expectedColor = i % 2 === 0 ? 'rgb(255, 255, 255)' : 'rgb(249, 250, 251)';
      const isCorrect = bgColor === expectedColor;
      console.log(`  Row ${i}: ${bgColor} ${isCorrect ? '✓' : '✗ Expected: ' + expectedColor}`);
    }

    // Check Direction column colors
    console.log('\n=== Checking Direction Column Colors ===');
    const directionCells = table.locator('tbody tr td:nth-child(3)');
    for (let i = 0; i < rowCount; i++) {
      const cell = directionCells.nth(i);
      const text = await cell.textContent();
      const color = await cell.evaluate(el => {
        return window.getComputedStyle(el).color;
      });
      const fontWeight = await cell.evaluate(el => {
        return window.getComputedStyle(el).fontWeight;
      });
      console.log(`  ${text}: color=${color}, weight=${fontWeight}`);
    }

    // Check button styling
    console.log('\n=== Checking Button Border Radius ===');
    const deleteBtn = page.locator('button.btn-delete');
    const exportBtn = page.locator('button.btn-export');
    const editBtn = page.locator('button.btn-primary');

    const deleteBorderRadius = await deleteBtn.evaluate(el => window.getComputedStyle(el).borderRadius);
    const exportBorderRadius = await exportBtn.evaluate(el => window.getComputedStyle(el).borderRadius);
    const editBorderRadius = await editBtn.evaluate(el => window.getComputedStyle(el).borderRadius);

    console.log(`  Delete Pattern button: border-radius=${deleteBorderRadius}`);
    console.log(`  Export Pattern button: border-radius=${exportBorderRadius}`);
    console.log(`  Edit Pattern button: border-radius=${editBorderRadius}`);

    // Take a full screenshot
    await page.screenshot({
      path: 'accounting-patterns-full.png',
      fullPage: true
    });
    console.log('\n✓ Full page screenshot saved as: accounting-patterns-full.png');

    // Take a screenshot of just the Accounting Entries table
    const tableElement = await accountingEntriesSection.locator('table.data-table');
    await tableElement.screenshot({
      path: 'accounting-entries-table.png'
    });
    console.log('✓ Table screenshot saved as: accounting-entries-table.png');

    // Take a screenshot of the buttons
    const detailActions = page.locator('.detail-actions');
    await detailActions.screenshot({
      path: 'pattern-buttons.png'
    });
    console.log('✓ Buttons screenshot saved as: pattern-buttons.png');

    console.log('\n=== Visual Inspection Complete ===');
    console.log('Screenshots have been saved for manual review.');

    // Keep browser open for 5 seconds for manual inspection
    console.log('\nBrowser will stay open for 5 seconds for manual inspection...');
    await page.waitForTimeout(5000);

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
    console.log('\n✓ Browser closed');
  }
})();
