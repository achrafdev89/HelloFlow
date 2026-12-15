export const categories = ['Produce', 'Packaging', 'Dry goods', 'Cold storage', 'Supplies'];
export const seedInventory = [
    ['HL-1042', 'Baby spinach', 'Produce', 'A-01-03', 24, 80, 2.4], ['HL-1078', 'Insulated liners', 'Packaging', 'B-02-01', 480, 100, 1.2], ['HL-1091', 'Organic carrots', 'Produce', 'A-03-02', 0, 60, 1.8], ['HL-1104', 'Meal kit cartons', 'Packaging', 'B-01-05', 1240, 200, 1.1], ['HL-1120', 'Basmati rice', 'Dry goods', 'C-04-01', 320, 80, 3.5], ['HL-1132', 'Greek yogurt', 'Cold storage', 'D-01-02', 42, 90, 1.9], ['HL-1146', 'Nitrile gloves', 'Supplies', 'E-02-04', 210, 50, 5.2], ['HL-1157', 'Cherry tomatoes', 'Produce', 'A-02-04', 180, 75, 2.8], ['HL-1163', 'Gel ice packs', 'Cold storage', 'D-03-01', 640, 150, 0.8], ['HL-1172', 'Black beans', 'Dry goods', 'C-01-06', 96, 100, 1.4], ['HL-1180', 'Packing tape', 'Supplies', 'E-01-02', 150, 40, 3.1], ['HL-1195', 'Fresh basil', 'Produce', 'A-04-02', 12, 40, 2.2], ['HL-1201', 'Brown paper bags', 'Packaging', 'B-03-01', 800, 150, 0.4], ['HL-1214', 'Cheddar cheese', 'Cold storage', 'D-02-03', 110, 60, 4.1], ['HL-1220', 'Quinoa', 'Dry goods', 'C-02-02', 250, 70, 3.9], ['HL-1236', 'Sweet potatoes', 'Produce', 'A-05-01', 190, 70, 2.3]
].map(([sku, name, category, location, quantity, minimum, cost]) => ({ sku, name, category, location, quantity, minimum, cost }));
export const seedOrders = [
    { id: 'OUT-2401', destination: 'Phoenix • Route 01', units: 180, status: 'Ready' }, { id: 'OUT-2402', destination: 'Tempe • Route 04', units: 96, status: 'Picking' }, { id: 'OUT-2403', destination: 'Mesa • Route 07', units: 240, status: 'Shipped' }, { id: 'OUT-2404', destination: 'Scottsdale • Route 02', units: 120, status: 'Picking' }, { id: 'OUT-2405', destination: 'Glendale • Route 03', units: 84, status: 'Ready' }
];
export const seedMovements = [
    { id: 'MV-101', sku: 'HL-1104', name: 'Meal kit cartons', type: 'Received', quantity: 240, at: '2026-12-14T14:30:00Z' }, { id: 'MV-102', sku: 'HL-1042', name: 'Baby spinach', type: 'Issued', quantity: 36, at: '2026-12-14T13:15:00Z' }, { id: 'MV-103', sku: 'HL-1163', name: 'Gel ice packs', type: 'Received', quantity: 120, at: '2026-12-14T12:00:00Z' }
];
export const stockStatus = item => item.quantity === 0 ? 'Out of stock' : item.quantity < item.minimum ? 'Low stock' : 'In stock';
export function summarize(items) { return { units: items.reduce((n, i) => n + i.quantity, 0), value: items.reduce((n, i) => n + i.quantity * i.cost, 0), low: items.filter(i => stockStatus(i) === 'Low stock').length, out: items.filter(i => stockStatus(i) === 'Out of stock').length, healthy: items.filter(i => stockStatus(i) === 'In stock').length }; }
export function filterInventory(items, { query = '', category = 'All categories', status = 'All statuses', sort = 'name' } = {}) { const q = query.trim().toLowerCase(); return items.filter(i => (!q || [i.name, i.sku, i.location, i.category].some(v => v.toLowerCase().includes(q))) && (category === 'All categories' || i.category === category) && (status === 'All statuses' || (status === 'Needs attention' && stockStatus(i) !== 'In stock') || stockStatus(i) === status)).sort((a, b) => sort === 'quantity' ? a.quantity - b.quantity : sort === 'quantity-desc' ? b.quantity - a.quantity : a.name.localeCompare(b.name)); }
export function adjustStock(items, sku, type, amount) { if (!['Received', 'Issued'].includes(type) || !Number.isSafeInteger(amount) || amount <= 0)
    throw Error('Enter a positive whole number.'); const item = items.find(i => i.sku === sku); if (!item)
    throw Error('Item not found.'); const quantity = item.quantity + (type === 'Received' ? amount : -amount); if (quantity < 0)
    throw Error('Cannot issue more units than are available.'); if (!Number.isSafeInteger(quantity))
    throw Error('Quantity is too large.'); return items.map(i => i.sku === sku ? { ...i, quantity } : i); }
export function validateItem(item, items, editingSku = null) { if (!item.name.trim() || !item.location.trim() || !item.sku.trim())
    throw Error('SKU, name and location are required.'); if (!categories.includes(item.category))
    throw Error('Choose a valid category.'); if (![item.quantity, item.minimum].every(x => Number.isSafeInteger(x) && x >= 0) || !Number.isFinite(item.cost) || item.cost < 0)
    throw Error('Enter valid non-negative quantities and cost.'); if (items.some(i => i.sku.toLowerCase() === item.sku.trim().toLowerCase() && i.sku !== editingSku))
    throw Error('This SKU already exists.'); return { ...item, sku: item.sku.trim().toUpperCase(), name: item.name.trim(), location: item.location.trim().toUpperCase() }; }
export function toCsv(items) { const quote = v => { let s = String(v); if (typeof v === 'string' && /^[\s]*[=+\-@\t\r]/.test(s))
    s = "'" + s; return '"' + s.replaceAll('"', '""') + '"'; }; return [['SKU', 'Name', 'Category', 'Location', 'Quantity', 'Minimum', 'Unit cost', 'Status'], ...items.map(i => [i.sku, i.name, i.category, i.location, i.quantity, i.minimum, i.cost, stockStatus(i)])].map(row => row.map(quote).join(',')).join('\r\n'); }
export const STORAGE_KEY = 'helloflow-wms-v2' ;
export function initialData(storage) { const fallback = { items: seedInventory, orders: seedOrders, movements: seedMovements, theme: 'light' }; try {
    const raw = JSON.parse(storage.getItem(STORAGE_KEY));
    if (raw && Array.isArray(raw.items) && Array.isArray(raw.orders) && Array.isArray(raw.movements) && raw.items.every(i => i && typeof i.sku === 'string' && typeof i.name === 'string' && typeof i.location === 'string' && categories.includes(i.category) && Number.isSafeInteger(i.quantity) && i.quantity >= 0 && Number.isSafeInteger(i.minimum) && i.minimum >= 0 && Number.isFinite(i.cost) && i.cost >= 0) && raw.orders.every(o => o && typeof o.id === 'string' && typeof o.destination === 'string' && Number.isFinite(o.units) && ['Picking', 'Ready', 'Shipped'].includes(o.status)) && raw.movements.every(m => m && typeof m.id === 'string' && typeof m.name === 'string' && typeof m.sku === 'string' && ['Received', 'Issued'].includes(m.type) && Number.isFinite(m.quantity) && !Number.isNaN(Date.parse(m.at))))
        return { ...fallback, ...raw, theme: raw.theme === 'dark' ? 'dark' : 'light' };
}
catch { } return fallback; }
