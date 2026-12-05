import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dashboardRows, shipmentDetail } from './demoShipments.ts';

test('new account has no shipments', () => {
  assert.deepEqual(dashboardRows({}, false), []);
  assert.deepEqual(dashboardRows(null, false), []);
});

test('demo account lists three, newest first', () => {
  assert.deepEqual(
    dashboardRows({ isDemo: true }, false).map((r) => r.id),
    ['A-0142', 'A-0139', 'A-0137'],
  );
});

test('A-0142 follows the live approval', () => {
  assert.equal(dashboardRows({ isDemo: true }, false)[0].status, 'needs_fixes');
  assert.equal(dashboardRows({ isDemo: true }, true)[0].status, 'approved');
});

test('every shipment opens; only the live sample goes to the check flow', () => {
  assert.deepEqual(
    dashboardRows({ isDemo: true }, false).map((r) => r.live),
    [true, false, false],
  );
});

test('past shipments have details', () => {
  const d = shipmentDetail({ isDemo: true }, 'A-0139');
  assert.ok(d);
  assert.equal(d.status, 'approved');
  assert.equal(d.papers.length, 5);
  assert.ok(d.fixes.length >= 1);
  assert.equal(shipmentDetail({ isDemo: true }, 'A-0137')?.fixes.length, 0);
});

test('no details for unknown ids, the live sample, or new accounts', () => {
  assert.equal(shipmentDetail({ isDemo: true }, 'A-9999'), null);
  assert.equal(shipmentDetail({ isDemo: true }, 'A-0142'), null);
  assert.equal(shipmentDetail({}, 'A-0139'), null);
});
