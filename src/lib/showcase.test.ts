import test from 'node:test';
import assert from 'node:assert/strict';
import { getRealScreenAsset, wrapIndex, getShowcaseSlots } from './showcase';

test('getRealScreenAsset returns real screenshots for all four FA panels', () => {
  assert.equal(getRealScreenAsset('home', 'fa')?.src, '/assets/aistudio/image_9c1580e6.png');
  assert.equal(getRealScreenAsset('store', 'fa')?.src, '/assets/aistudio/image_c42fba96.png');
  assert.equal(getRealScreenAsset('vendor', 'fa')?.src, '/assets/aistudio/image_43b8760b.png');
  assert.equal(getRealScreenAsset('driver', 'fa')?.src, '/assets/aistudio/image_3636940e.png');
});

test('getRealScreenAsset returns null on English routes and non-photo screens', () => {
  assert.equal(getRealScreenAsset('home', 'en'), null);
  assert.equal(getRealScreenAsset('store', 'en'), null);
  assert.equal(getRealScreenAsset('vendor', 'en'), null);
  assert.equal(getRealScreenAsset('driver', 'en'), null);
  assert.equal(getRealScreenAsset('admin', 'fa'), null);
  assert.equal(getRealScreenAsset('books', 'fa'), null);
});

test('wrapIndex handles positive, negative, and out-of-range indices', () => {
  assert.equal(wrapIndex(0, 4), 0);
  assert.equal(wrapIndex(4, 4), 0);
  assert.equal(wrapIndex(-1, 4), 3);
  assert.equal(wrapIndex(5, 4), 1);
  assert.equal(wrapIndex(2, 0), 0);
});

test('getShowcaseSlots computes active, prev, and next indices accurately', () => {
  assert.deepEqual(getShowcaseSlots(0, 4), { active: 0, prev: 3, next: 1 });
  assert.deepEqual(getShowcaseSlots(3, 4), { active: 3, prev: 2, next: 0 });
  assert.deepEqual(getShowcaseSlots(1, 4), { active: 1, prev: 0, next: 2 });
});
