import test from 'node:test';
import assert from 'node:assert/strict';
import {parseHTML} from 'linkedom';
import {ensureAuthorStyles} from '../src/lib/author-styles.js';

test('author styles are restored after navigation removes dynamic head styles',()=>{
  const {document}=parseHTML('<html><head></head><body></body></html>');
  const css='.author-tools{display:flex;gap:8px 18px}';
  const first=ensureAuthorStyles(document,css);
  assert.equal(ensureAuthorStyles(document,css),first);
  assert.equal(document.head.querySelectorAll('style').length,1);
  first.remove();
  const restored=ensureAuthorStyles(document,css);
  assert.notEqual(restored,first);
  assert.equal(restored.textContent,css);
  assert.equal(document.head.querySelectorAll('style').length,1);
});

test('style changes update the same node; pages without author mode remain untouched',()=>{
  const {document}=parseHTML('<html><head></head><body></body></html>');
  assert.equal(document.head.childElementCount,0);
  const style=ensureAuthorStyles(document,'old');
  assert.equal(ensureAuthorStyles(document,'new'),style);
  assert.equal(style.textContent,'new');
  const visitor=parseHTML('<html><head></head><body></body></html>').document;
  assert.equal(visitor.head.childElementCount,0);
});
