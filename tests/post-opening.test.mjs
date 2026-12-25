import test from 'node:test';
import assert from 'node:assert/strict';
import { postOpening } from '../src/lib/post-text.js';

test('home openings use the first two real paragraphs, without Markdown syntax', () => {
  assert.deepEqual(postOpening('.lead\nFirst **words**, [a link](https://example.org).\n\nSecond paragraph.\n\nThird.'), [
    { type: 'paragraph', text: 'First words, a link.' },
    { type: 'paragraph', text: 'Second paragraph.' },
  ]);
});
test('headings and lists preserve the shape of the actual opening', () => {
  assert.deepEqual(postOpening('## This year\n\n- **One**\n- [Two](https://example.org)\n- Three'), [
    { type: 'heading', text: 'This year' },
    { type: 'list', items: ['One', 'Two'], ordered: false, start: 1 },
  ]);
  assert.deepEqual(postOpening('3. First\n4. Second')[0], { type: 'list', items: ['First', 'Second'], ordered: true, start: 3 });
});
test('photos, embeds and code do not turn into feed text or expose later sections', () => {
  assert.deepEqual(postOpening('![Lake](lake.jpg)\n\nhttps://youtu.be/test\n\n```js\ncode()\n```\n\nFirst words.\n\n![Next](next.jpg)\n\nLater section.'), [
    { type: 'paragraph', text: 'First words.' },
  ]);
  assert.deepEqual(postOpening('First.\n\n## Later\n\nSecond.'), [{ type: 'paragraph', text: 'First.' }]);
  assert.deepEqual(postOpening('First.\n![Photo](photo.jpg)\n\nAnother caption.'), [{ type: 'paragraph', text: 'First.' }]);
  assert.deepEqual(postOpening('![Only photo](photo.jpg)'), []);
  assert.deepEqual(postOpening(''), []);
});
test('long openings stay within a readable length and finish at a word boundary', () => {
  assert.deepEqual(postOpening('One two three four five six.', 18), [{ type: 'paragraph', text: 'One two three…' }]);
});
