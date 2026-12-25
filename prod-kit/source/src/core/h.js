// Small helpers for the page text. Every word a shopper reads is written once as 'key|Text' and lands in strings.json under its key.
export const STR = {};
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const keyOf = (s) => { const i = s.indexOf('|'); return i < 0 ? s : s.slice(0, i); };
export function t(s, v) {
  const i = s.indexOf('|'); let x;
  if (i < 0) { x = STR[s]; if (x == null) throw new Error('no words for ' + s); } else { const k = s.slice(0, i); x = s.slice(i + 1); STR[k] = x; }
  return v ? x.replace(/\{(\w+)\}/g, (m, n) => (v[n] == null ? m : v[n])) : x;
}
/** an element whose whole text is one string */
export const w = (tag, cls, s, v, more = '') => { const x = esc(t(s, v)); return `<${tag}${cls ? ` class="${cls}"` : ''} data-string="${keyOf(s)}"${more ? ' ' + more : ''}>${x}</${tag}>`; };
/** an attribute that is a string: aria-label, placeholder, title */
export const at = (name, s, v) => { const x = esc(t(s, v)); return `${name}="${x}" data-string-${name}="${keyOf(s)}"`; };
/** a value that comes from the data */
export const d = (tag, cls, field, value, more = '') => `<${tag}${cls ? ` class="${cls}"` : ''} data-field="${field}"${more ? ' ' + more : ''}>${esc(value)}</${tag}>`;
export const ico = (id, c = '') => `<svg class="w-i${c ? ' ' + c : ''}" aria-hidden="true" focusable="false"><use href="#i-${id}"/></svg>`;
export const cls = (...a) => a.filter(Boolean).join(' ');
/** what a control does: do('add', 'pepe') is read by the one listener of the page */
export const go = (act, arg) => `data-act="${act}"${arg == null ? '' : ` data-a="${esc(arg)}"`}`;
/** a part of the page that redraws itself when its own signature changes */
export const isle = (name, arg, html, tag = 'div', c = '', more = '') => `<${tag} data-is="${name}"${arg == null ? '' : ` data-k="${esc(arg)}"`}${c ? ` class="${c}"` : ''}${more ? ' ' + more : ''}>${html}</${tag}>`;
export const each = (l, f, sep = '') => l.map(f).join(sep);
