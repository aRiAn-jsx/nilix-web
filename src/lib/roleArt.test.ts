import test from 'node:test';
import assert from 'node:assert/strict';
import { ROLE_ARTWORKS, getRoleArtwork } from './roleArt';

test('maps all four role IDs to unique WebP illustrations with bilingual alt text', () => {
  const ids = ['store', 'distributor', 'driver', 'admin'] as const;
  const srcs = new Set<string>();

  for (const id of ids) {
    const art = getRoleArtwork(id);
    assert.ok(art, `missing artwork for ${id}`);
    assert.equal(art, ROLE_ARTWORKS[id]);
    assert.match(art.src, /^\/assets\/aistudio\/[a-zA-Z0-9_-]+\.webp$/);
    assert.ok(!srcs.has(art.src), `duplicate artwork src for ${id}`);
    srcs.add(art.src);
    assert.ok(art.alt.fa.length > 0 && art.alt.en.length > 0);
  }
});
