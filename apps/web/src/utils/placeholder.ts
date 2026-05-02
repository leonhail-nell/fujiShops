/**
 * Inline SVG placeholder generator. Produces a data: URL of an SVG with a
 * tinted background and the product name overlaid — no external requests, so
 * it always renders even offline.
 */

const PALETTE: Record<string, { bg: string; accent: string; ink: string }> = {
  crimson: { bg: "#F8E5E5", accent: "#B8202E", ink: "#3A1212" },
  indigo: { bg: "#E5EAF8", accent: "#3A4FB8", ink: "#1A1F3A" },
  forest: { bg: "#E5F1E9", accent: "#2F7A48", ink: "#143120" },
  amber: { bg: "#FBF1DC", accent: "#C2820B", ink: "#3F2A07" },
  charcoal: { bg: "#E9EAEC", accent: "#2C2F36", ink: "#11131A" },
  sakura: { bg: "#FBE3EB", accent: "#D45D7E", ink: "#56182A" },
  sand: { bg: "#F4EFE6", accent: "#9C8557", ink: "#3F341E" },
  sky: { bg: "#E1F1F8", accent: "#3F8FB8", ink: "#16384A" },
};

export type PlaceholderColor = keyof typeof PALETTE;

export const PLACEHOLDER_COLORS = Object.keys(PALETTE) as PlaceholderColor[];

function escapeXml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export interface PlaceholderOptions {
  width?: number;
  height?: number;
  label?: string;
  color?: PlaceholderColor;
}

/**
 * Returns a `data:image/svg+xml` URI suitable for use as an <img src>.
 * Designed to feel like real product imagery: soft tinted background, a
 * geometric Mt. Fuji-style mark, and the product name in serif type.
 */
export function placeholderImage({
  width = 800,
  height = 800,
  label = "fujiShops",
  color = "crimson",
}: PlaceholderOptions = {}): string {
  const { bg, accent, ink } = PALETTE[color] ?? PALETTE.crimson;
  const safeLabel = escapeXml(label);

  // Pick a font size that will fit roughly within the box width.
  const charBudget = Math.max(width / 16, 12);
  const fontSize = Math.max(18, Math.min(54, Math.round(charBudget)));

  // Wrap label into up to 2 lines of ~16 chars each.
  const words = safeLabel.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if ((current + " " + word).trim().length > 18 && current) {
      lines.push(current);
      current = word;
    } else {
      current = (current + " " + word).trim();
    }
    if (lines.length === 1 && current.length > 18) {
      lines.push(current);
      current = "";
      break;
    }
  }
  if (current) lines.push(current);
  const renderedLines = lines.slice(0, 2);

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${bg}"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0.18"/>
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#g)"/>
  <g transform="translate(${width / 2} ${height * 0.42})" opacity="0.9">
    <circle cx="${width * 0.18}" cy="${-height * 0.06}" r="${width * 0.05}" fill="${accent}" opacity="0.35"/>
    <path d="M ${-width * 0.32} ${height * 0.18}
             L ${-width * 0.08} ${-height * 0.18}
             L 0 ${height * 0.04}
             L ${width * 0.1} ${-height * 0.14}
             L ${width * 0.32} ${height * 0.18} Z"
          fill="${accent}" opacity="0.85"/>
    <path d="M ${-width * 0.18} ${height * 0.05}
             L ${-width * 0.08} ${-height * 0.04}
             L 0 ${height * 0.02}
             L ${width * 0.1} ${-height * 0.02}
             L ${width * 0.16} ${height * 0.05} Z"
          fill="#FFFFFF" opacity="0.55"/>
  </g>
  <g font-family="'Playfair Display', Georgia, serif" fill="${ink}" text-anchor="middle">
    ${renderedLines
      .map(
        (line, idx) =>
          `<text x="${width / 2}" y="${height * 0.78 + idx * (fontSize + 6)}" font-size="${fontSize}" font-weight="600">${line}</text>`,
      )
      .join("\n    ")}
  </g>
  <text x="${width / 2}" y="${height * 0.92}" font-family="'Inter', Helvetica, sans-serif" font-size="${Math.round(fontSize * 0.45)}" fill="${ink}" opacity="0.55" text-anchor="middle" letter-spacing="3">FUJISHOPS</text>
</svg>`.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
