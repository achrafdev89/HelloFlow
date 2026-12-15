import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => { await page.goto('/'); });
test('dashboard shows current counts and routes to stock alerts', async ({ page }) => {
  await page.getByRole('button', {name:'Stock overview',exact:true}).click();
  await expect(page.getByRole('heading', { name: 'Operations overview.' })).toBeVisible();
  await expect(page.getByText('4,744', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Review stock alerts' }).click();
  await expect(page.getByText('5 of 16 items')).toBeVisible();
  await page.getByRole('textbox', { name: 'Search inventory' }).fill('no such product');
  await expect(page.getByText('No items found')).toBeVisible();
});
test('stock issues validate and persist on reload', async ({ page }) => {
  await page.getByRole('button', { name: 'Inventory', exact: true }).click();
  await page.getByRole('textbox', { name: 'Search inventory' }).fill('baby spinach');
  await page.getByRole('button', { name: 'Adjust Baby spinach' }).click();
  await page.getByLabel('Movement type').selectOption('Issued');
  await page.getByLabel('Quantity', { exact: true }).fill('999');
  await page.getByRole('button', { name: 'Record movement', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('Cannot issue');
  await page.getByLabel('Quantity', { exact: true }).fill('4');
  await page.getByRole('button', { name: 'Record movement', exact: true }).click();
  await expect(page.getByText('Stock movement recorded.')).toBeVisible();
  await page.reload();
  await page.getByRole('button', { name: 'Inventory', exact: true }).click();
  await page.getByRole('textbox', { name: 'Search inventory' }).fill('baby spinach');
  await expect(page.locator('tbody').getByText('20', { exact: true })).toBeVisible();
});
test('create inventory record and download CSV', async ({ page }) => {
  await page.getByRole('button',{name:'Stock overview',exact:true}).click();
  await page.getByRole('button', { name: 'Add item' }).click();
  await page.getByLabel('SKU', { exact: true }).fill('HL-9999');
  await page.getByLabel('Location', { exact: true }).fill('A-99');
  await page.getByLabel('Item name').fill('Demo test boxes');
  await page.getByLabel('On hand', { exact: true }).fill('33');
  await page.getByLabel('Minimum stock').fill('10');
  await page.getByLabel('Unit cost ($)').fill('2');
  await page.getByRole('button', { name: 'Save item' }).click();
  await expect(page.getByText('New item added.')).toBeVisible();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export CSV' }).click();
  expect((await download).suggestedFilename()).toBe('helloflow-inventory.csv');
});
test('mobile navigation, theme and order workflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Open navigation' }).click();
  await page.getByRole('button', { name: 'Legacy demo orders' }).click();
  await page.getByRole('button', { name: 'Mark ready' }).first().click();
  await expect(page.getByText('Order status updated.')).toBeVisible();
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await expect(page.locator('.app.dark')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
});
test('replenishment, floor map and cycle count work together',async({page})=>{await page.getByRole('button',{name:'External stock receipts',exact:true}).click();await page.getByRole('button',{name:'Request stock'}).first().click();await page.getByRole('button',{name:'Receive stock'}).first().click();await expect(page.getByText('Completed',{exact:true})).toBeVisible();await page.getByRole('button',{name:'Warehouse map',exact:true}).click();await page.getByRole('button',{name:/B \/ Packaging/}).click();await expect(page.getByRole('heading',{name:'Zone B inventory'})).toBeVisible();await page.getByRole('button',{name:'Cycle counting',exact:true}).click();await page.getByLabel('SKU / barcode').fill('HL-1042');await page.getByLabel('Physical count').fill('30');await page.getByRole('button',{name:'Confirm count'}).click();await expect(page.getByText('Operation completed.')).toBeVisible();await page.getByRole('button',{name:'Notifications & activity',exact:true}).click();await expect(page.getByText(/Counted HL-1042/)).toBeVisible();});
test('CSV import adds an item and records activity',async({page})=>{await page.getByRole('button',{name:'External stock receipts',exact:true}).click();await page.getByLabel('CSV preview / paste').fill('SKU,Name,Category,Location,Quantity,Minimum,Unit cost\nTEST-99,Demo boxes,Packaging,B-01,10,5,1');await page.getByRole('button',{name:'Import new items'}).click();await expect(page.getByText('Operation completed.')).toBeVisible();await page.getByRole('button',{name:'Inventory',exact:true}).click();await page.getByRole('textbox',{name:'Search inventory'}).fill('TEST-99');await expect(page.getByText('Demo boxes')).toBeVisible();});
test('WMS receiving creates a directed putaway assignment',async({page})=>{await page.getByRole('button',{name:'Inbound / ASN',exact:true}).click();await page.getByLabel('Vendor',{exact:true}).fill('Demo Farms');await page.getByRole('combobox',{name:'Item / SKU',exact:true}).selectOption('HL-1042');await page.getByLabel('Expected units').fill('20');await page.getByRole('button',{name:'Create ASN',exact:true}).click();await expect(page.getByText('Operation completed.')).toBeVisible();await page.getByRole('combobox',{name:'Open ASN',exact:true}).selectOption({index:1});await page.getByLabel('License plate (scan or type)').fill('BROWSER-PALLET');await page.getByLabel('Lot / batch').fill('LOT-01');await page.getByLabel('Received units').fill('20');await page.getByRole('button',{name:'Confirm receipt'}).click();await page.getByRole('button',{name:'RF terminal',exact:true}).click();await page.getByRole('combobox',{name:'Work assignment',exact:true}).selectOption({index:1});await page.getByRole('button',{name:'Claim task'}).click();await page.getByLabel('Scan source bin').fill('RCV-01');await page.getByLabel('Scan LPN').fill('BROWSER-PALLET');await page.getByLabel('Scan destination bin').fill('A-01-03');await page.getByLabel('Confirm quantity').fill('20');await page.getByRole('button',{name:'Confirm directed work'}).click();await expect(page.getByText('Operation completed.')).toBeVisible();});
