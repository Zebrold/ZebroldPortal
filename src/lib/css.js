// Turns a computed CSS string ("color: red; border: 1px solid") into a React style object.
// The browser expands shorthands here, so a changed `border` never wipes out a separate `border-left`.
const cache = new Map();
const probe = document.createElement('div');

export function css(text) {
  if (!text) return undefined;
  let style = cache.get(text);
  if (!style) {
    probe.style.cssText = text;
    style = {};
    for (const name of probe.style) {
      const key = name.startsWith('--') ? name : name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      style[key] = probe.style.getPropertyValue(name);
    }
    if (cache.size > 2000) cache.clear();
    cache.set(text, style);
  }
  return style;
}
