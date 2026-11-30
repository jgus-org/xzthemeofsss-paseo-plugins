export const ANNOTATION_ICON = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a3 3 0 0 1-3 3H9l-6 3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3z"/><path d="M8 8h8M8 12h5"/></svg>';

const READABLE_CONTRAST = 3;

const linearize = (value: number): number => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;

const luminance = (color: string): number | null => {
  const channels = /^(?:rgb|rgba)\(\s*([^)]+?)\s*\)$/.exec(color.trim())?.[1].split(/[\s,/]+/).map(Number);
  if (!channels || channels.length < 3 || channels.some((value) => !Number.isFinite(value))) return null;
  if (channels.length > 3 && channels[3] < 1) return null;
  const [red, green, blue] = channels.slice(0, 3).map((value) => linearize(Math.min(255, Math.max(0, value)) / 255));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const contrast = (first: number, second: number): number => (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);

const readableForeground = (anchor: HTMLElement, background: string, readStyle: (element: Element) => CSSStyleDeclaration): string => {
  const surface = luminance(background), sampled = readStyle(anchor).color, ink = luminance(sampled);
  if (surface === null || ink === null) return sampled;
  if (contrast(ink, surface) >= READABLE_CONTRAST) return sampled;
  for (let node = anchor.parentElement; node; node = node.parentElement) {
    const color = readStyle(node).color, ancestor = luminance(color);
    if (ancestor !== null && contrast(ancestor, surface) >= READABLE_CONTRAST) return color;
  }
  return surface < 0.5 ? "rgb(255, 255, 255)" : "rgb(0, 0, 0)";
};

export function annotationPalette(element: HTMLElement, anchor: HTMLElement, surfaceAnchor = anchor): void {
  const readStyle = anchor.ownerDocument.defaultView!.getComputedStyle.bind(anchor.ownerDocument.defaultView);
  const input = readStyle(anchor);
  let surface = surfaceAnchor;
  while (surface.parentElement && ["transparent", "rgba(0, 0, 0, 0)"].includes(readStyle(surface).backgroundColor)) surface = surface.parentElement;
  const background = readStyle(surface).backgroundColor;
  const foreground = readableForeground(anchor, background, readStyle);
  const values = {
    "--quote-font": input.fontFamily,
    "--quote-fg": foreground,
    "--quote-muted": `color-mix(in srgb, ${foreground} 72%, transparent)`,
    "--quote-border": `color-mix(in srgb, ${foreground} 12%, transparent)`,
    "--quote-chip": `color-mix(in srgb, ${foreground} 11%, ${background})`,
    "--quote-hover": `color-mix(in srgb, ${foreground} 10%, transparent)`,
    "--quote-bg": background,
  };
  for (const [name, value] of Object.entries(values)) if (element.style.getPropertyValue(name) !== value) element.style.setProperty(name, value);
}
