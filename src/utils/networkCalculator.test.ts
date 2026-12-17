import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateNetworkSizing } from './networkCalculator.ts';

test('calculateNetworkSizing computes small office cabling, PoE wattage, and 10U rack cleanly', () => {
  const rec = calculateNetworkSizing({
    lanNodes: 16,
    poeDevices: 6,
    avgCableMeters: 30,
    cableGrade: 'cat6-commscope',
  });

  // 22 endpoints * 30m * 1.15 = 759m -> 3 boxes of 305m
  assert.equal(rec.totalCableMeters, 759);
  assert.equal(rec.cableBoxes305m, 3);
  assert.equal(rec.recommendedSwitchCount, 2);
  assert.equal(rec.recommendedRackId, 'tu-rack-10u-d500-maxtel');
  assert.equal(rec.recommendedCableId, 'cap-mang-cat6-commscope-1427254-6');
  assert.ok(rec.estimatedPoeWatts > 100);
  assert.equal(rec.items.length, 5);
});

test('calculateNetworkSizing scales up to 20U rack and multiple switches for large enterprise deployments', () => {
  const rec = calculateNetworkSizing({
    lanNodes: 48,
    poeDevices: 16,
    avgCableMeters: 45,
    cableGrade: 'cat6-norden',
  });

  assert.equal(rec.recommendedCableId, 'cap-mang-cat6-norden-23awg');
  assert.equal(rec.recommendedRackId, 'tu-rack-20u-d600-maxtel');
  assert.ok(rec.recommendedSwitchCount >= 3);
  assert.ok(rec.cableBoxes305m >= 10);
});
