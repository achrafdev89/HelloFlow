# HelloFlow WMS — recruiter walkthrough

Created with love by Achraf Chibane ♥. Independent portfolio implementation inspired by standard warehouse management workflows, not affiliated with HighJump, Körber, Infios or HelloFresh. Public reference: [Warehouse management](https://koerber-supplychain.com/wms-ppc-chat/) and [HighJump Warehouse Advantage feature overview](https://www.yumpu.com/en/document/view/10181312/highjump-warehouse-advantage-highjump-software-inc).

## Receiving through shipping

1. Start the local recruiter demo with `npm install` and `npm run dev`. Open the WMS control tower.
2. In **Inbound / ASN**, create an ASN for Demo Farms, SKU HL-1042, 20 units.
3. Select that ASN, receive LPN `DEMO-PALLET-01`, lot `LOT-01`, 20 units. Set an optional future expiry date. Receipt raises total SKU stock from 24 to 44. The pallet is not available for allocation while at RCV-01.
4. In **Directed work queue** select the new putaway task and claim it. In the RF task form, enter the displayed source, LPN, destination and quantity exactly; submit. Putaway changes location, not total stock.
5. In **Order & wave planning**, create an order for Demo Market, SKU HL-1042, 10 units. Select the order and release a FEFO wave. It generates reserved pick work. FIFO instead chooses the oldest receipt; FEFO prioritizes the earliest known expiry, then oldest receipt, excluding expired lots. Undated stock sorts last for FEFO.
6. In **RF terminal**, select and claim each pick task and confirm the displayed scan values. Inventory remains on hand but staged and unavailable. When all picks are complete, the order is Picked.
7. Back in **Order & wave planning**, select the picked order, enter `CARTON-01`, confirm packing. Select the packed order again, enter `TRAILER-01`, and confirm shipment. SKU total drops from 44 to 34.
8. In **Transaction inquiry**, search for `DEMO-PALLET-01` or `HL-1042` to review the transaction history.

## Reserve replenishment

Open Directed work queue; choose reserve LPN `RES-HL-1078`, target `B-02-01`, quantity 30. Create and claim task; confirm scanned values. Total HL-1078 stays 480 while 30 units move from reserve to the pick face.

## Design decisions / limits

- PostgreSQL serializes mutations to a versioned JSONB workspace. The LPN subledger and SKU totals are reconciled in shared business logic. This is not a high-throughput normalized production database.
- ASN and fulfillment orders have one SKU each. Wave release supports up to 100 orders. Reservation is atomic. No partial task confirmation or automatic exception recovery; unpicked orders can be cancelled to release allocations. Manual transfer and count require unrestricted stock. Legacy SKU-level counts and adjustments are retained, but use LPN inquiry for location-level work.
- Quality holds block allocation and ordinary stock adjustments; no separate regulatory quality release workflow. Expired stock is excluded from new wave allocation and pick confirmation. A lot expiring during a partially picked order needs manual exception handling not implemented here.
- RF screen supports keyboard-wedge barcode scanners and manual input, not HighJump RF protocol. Real scanner and camera hardware are untested. No access to proprietary UI, APIs or internal configuration was used.
- Only fictional data. No affiliation, trademark license, or production-readiness claim. No external ERP, EDI, carrier, label-printing, voice or automation integrations.
