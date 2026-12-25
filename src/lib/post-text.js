import { marked } from 'marked';

export function stripCommands(value) {
  return value.replace(/^\.(?:lead|loud|foot)[ \t]*\r?\n/gm, '');
}
function inlineText(tokens = []) {
  return tokens.map(token => {
    if (token.type === 'image' || token.type === 'html') return '';
    if (token.tokens) return inlineText(token.tokens);
    return token.text || (token.type === 'br' ? ' ' : '');
  }).join('');
}
export function postSummary(body, limit = 180) {
  const paragraph = marked.lexer(stripCommands(body || '')).find(token =>
    token.type === 'paragraph' && inlineText(token.tokens).trim() && !/^https?:\/\/\S+$/.test(token.text.trim()));
  const value = inlineText(paragraph?.tokens).replace(/\s+/g, ' ').trim();
  return value.length > limit ? value.slice(0, limit).replace(/\s+\S*$/, '') + '…' : value;
}

// A feed opening follows the author's text, including introductory headings
// and lists. Descriptions and hand-written excerpts remain separate metadata.
export function postOpening(body, limit = 650) {
  const blocks = [];
  let remaining = limit;
  let paragraphs = 0;
  const clean = tokens => inlineText(tokens).replace(/\s+/g, ' ').trim();
  const take = text => {
    if (text.length <= remaining) {
      remaining -= text.length;
      return text;
    }
    const cut = text.slice(0, remaining).replace(/\s+\S*$/, '').trimEnd();
    remaining = 0;
    return cut ? cut + '…' : '';
  };
  for (const token of marked.lexer(stripCommands(body || ''))) {
    if (remaining <= 0 || paragraphs >= 2) break;
    if (token.type === 'heading') {
      if (paragraphs) break;
      const text = take(clean(token.tokens));
      if (text) blocks.push({ type: 'heading', text });
    } else if (token.type === 'paragraph') {
      const value = clean(token.tokens);
      if (!value) {
        if (paragraphs && token.tokens?.some(item => item.type === 'image')) break;
        continue;
      }
      if (/^https?:\/\/\S+$/.test(value)) continue;
      const text = take(value);
      if (text) blocks.push({ type: 'paragraph', text });
      paragraphs++;
      if (token.tokens?.some(item => item.type === 'image')) break;
    } else if (token.type === 'list') {
      const items = [];
      for (const item of token.items.slice(0, 2 - paragraphs)) {
        const value = item.tokens.map(child => clean(child.tokens)).filter(Boolean).join(' ');
        const text = take(value);
        if (text) items.push(text);
        if (remaining <= 0) break;
      }
      if (items.length) {
        blocks.push({ type: 'list', items, ordered: token.ordered, start: token.start || 1 });
        paragraphs += items.length;
      }
    }
  }
  return blocks;
}
export {escapeHTML} from './escape-html.js';
