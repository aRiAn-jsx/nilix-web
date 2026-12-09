import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DISTRIBUTOR_MODULES,
  formatModuleCounter,
  getDistributorModule,
  getDistributorModuleUrl,
  getNextModuleIndex,
  resolveDistributorModuleIndex,
} from './distributorModules';

test('defines all 6 distributor panel modules with valid assets and bilingual content', () => {
  assert.equal(DISTRIBUTOR_MODULES.length, 6);
  const ids = new Set<string>();
  const images = new Set<string>();

  for (const mod of DISTRIBUTOR_MODULES) {
    assert.ok(!ids.has(mod.id), `duplicate module id: ${mod.id}`);
    ids.add(mod.id);

    assert.match(mod.image, /^\/assets\/aistudio\/image_[a-f0-9]+\.png$/);
    assert.ok(!images.has(mod.image), `duplicate module image: ${mod.image}`);
    images.add(mod.image);

    assert.ok(mod.icon.length > 0, `expected icon for ${mod.id}`);
    assert.ok(mod.tab.fa.length > 0 && mod.tab.en.length > 0);
    assert.ok(mod.title.fa.length > 0 && mod.title.en.length > 0);
    assert.ok(mod.summary.fa.length > 0 && mod.summary.en.length > 0);
    assert.equal(mod.capabilities.length, 4, `expected 4 capabilities for ${mod.id}`);

    for (const cap of mod.capabilities) {
      assert.ok(cap.lead.fa.length > 0 && cap.lead.en.length > 0);
      assert.ok(cap.detail.fa.length > 0 && cap.detail.en.length > 0);
    }
  }
});

test('wraps distributor module indices cleanly in both directions', () => {
  assert.equal(resolveDistributorModuleIndex(0), 0);
  assert.equal(resolveDistributorModuleIndex(-1), 5);
  assert.equal(resolveDistributorModuleIndex(6), 0);
  assert.equal(getDistributorModule(4).id, 'accounting');
  assert.equal(getDistributorModule(-1).id, 'club');
});

test('formats live browser URLs for each module', () => {
  assert.equal(getDistributorModuleUrl(getDistributorModule(0)), 'web.nilix.co/vendor/orders');
  assert.equal(getDistributorModuleUrl(getDistributorModule(4)), 'web.nilix.co/vendor/accounting');
  assert.equal(getDistributorModuleUrl(getDistributorModule(5)), 'web.nilix.co/vendor/club');
});

test('keyboard navigation respects RTL and LTR directions plus Home/End', () => {
  assert.equal(getNextModuleIndex(0, 'ArrowRight', false), 1);
  assert.equal(getNextModuleIndex(0, 'ArrowLeft', false), 5);
  assert.equal(getNextModuleIndex(0, 'ArrowRight', true), 5);
  assert.equal(getNextModuleIndex(0, 'ArrowLeft', true), 1);
  assert.equal(getNextModuleIndex(0, 'ArrowDown', true), 1);
  assert.equal(getNextModuleIndex(0, 'ArrowUp', true), 5);
  assert.equal(getNextModuleIndex(5, 'ArrowDown', false), 0);
  assert.equal(getNextModuleIndex(3, 'Home', true), 0);
  assert.equal(getNextModuleIndex(1, 'End', true), 5);
  assert.equal(getNextModuleIndex(2, 'Enter', false), null);
});

test('formats localized module counter accurately', () => {
  assert.equal(formatModuleCounter(0, 'fa'), '۰۱ از ۰۶');
  assert.equal(formatModuleCounter(4, 'fa'), '۰۵ از ۰۶');
  assert.equal(formatModuleCounter(5, 'en'), '06 / 06');
});
