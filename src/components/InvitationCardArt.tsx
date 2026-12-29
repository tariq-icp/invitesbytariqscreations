import React, { useId } from 'react';
import { InvitationTemplate, LayoutVariant, LogoVariant, StyleOverrides } from '../types/template';

interface InvitationCardArtProps {
  template: InvitationTemplate;
  values?: Record<string, string>;
  customPhotoDataUrl?: string | null;
  styleOverrides?: StyleOverrides;
  className?: string;
  svgRef?: React.RefObject<SVGSVGElement | null>;
}

function getVal(
  template: InvitationTemplate,
  values: Record<string, string> | undefined,
  role: string
): string {
  if (values && role in values) {
    return values[role];
  }
  return template.fields.find((f) => f.role === role)?.value ?? '';
}

interface ZoneGeometry {
  centerY: number;
  scale: number;
  showCrest: boolean;
}

// Every typography mode is laid out naturally around (270, 400) spanning y = 140..660 (height = 520px).
// centerY places that composition squarely in the exact visually verified unobstructed arch of each artwork.
const ZONE_MAP: Record<LayoutVariant, ZoneGeometry> = {
  'lotus-arch': { centerY: 348, scale: 0.72, showCrest: true },
  'truck-arch': { centerY: 332, scale: 0.67, showCrest: false },
  'ajrak-rect': { centerY: 318, scale: 0.70, showCrest: true },
  'qaleen-cartouche': { centerY: 322, scale: 0.70, showCrest: true },
  'walima-arch': { centerY: 286, scale: 0.56, showCrest: false },
  'nikah-lanterns': { centerY: 320, scale: 0.60, showCrest: false },
  'mandala-center': { centerY: 312, scale: 0.63, showCrest: true },
  'chandelier-ballroom': { centerY: 386, scale: 1.0, showCrest: false },
  'haldi-courtyard': { centerY: 344, scale: 0.63, showCrest: true },
  'botanical-deckle': { centerY: 348, scale: 0.65, showCrest: false },
  'english-manor': { centerY: 356, scale: 0.68, showCrest: false },
  'black-tie-deco': { centerY: 310, scale: 0.63, showCrest: true },
  'silver-wreath': { centerY: 454, scale: 0.60, showCrest: false },
  'emerald-peacock': { centerY: 420, scale: 0.70, showCrest: true },
  'sculpted-3d': { centerY: 463, scale: 0.56, showCrest: false },
  'emerald-brass-nikah': { centerY: 430, scale: 0.68, showCrest: true },
  'pressed-floral': { centerY: 440, scale: 0.74, showCrest: true },
  'noir-velvet-gold': { centerY: 428, scale: 0.70, showCrest: true },
  'crimson-velvet-nikah': { centerY: 410, scale: 0.84, showCrest: true },
  'lilac-3d-arch': { centerY: 476, scale: 0.62, showCrest: false },
  'rainbow-papercut': { centerY: 424, scale: 0.68, showCrest: true },
  'teal-peacock-night': { centerY: 398, scale: 0.75, showCrest: true },
  'blush-pearl-drape': { centerY: 438, scale: 0.64, showCrest: false },
  'sculpted-wavy-oval': { centerY: 478, scale: 0.56, showCrest: false },
  'maroon-gold-foil': { centerY: 397, scale: 0.74, showCrest: true },
  'navy-magnolia-gold': { centerY: 404, scale: 0.72, showCrest: true },
  'udaipur-sunset-palace': { centerY: 400, scale: 0.72, showCrest: true },
  'sage-eucalyptus-wash': { centerY: 403, scale: 0.74, showCrest: true },
  'amber-bell-mandap': { centerY: 460, scale: 0.72, showCrest: true },
  'terracotta-autumn-wash': { centerY: 440, scale: 0.74, showCrest: true },
  'obsidian-peacock-foil': { centerY: 480, scale: 0.96, showCrest: true },
  'floating-lantern-nikah': { centerY: 416, scale: 0.88, showCrest: true },
  'rose-gold-marble': { centerY: 482, scale: 0.82, showCrest: true },
  'royal-truck-art-pop': { centerY: 510, scale: 0.92, showCrest: true },
  'kashmiri-jamawar': { centerY: 515, scale: 0.93, showCrest: true },
  'venetian-mirror-garden': { centerY: 520, scale: 0.82, showCrest: true },
  'multani-blue-pottery': { centerY: 526, scale: 0.98, showCrest: true },
  'sheesh-mahal-mirrorwork': { centerY: 478, scale: 0.90, showCrest: true },
  'pichwai-lotus-cranes': { centerY: 432, scale: 0.92, showCrest: true },
  'charcoal-liquid-gold': { centerY: 495, scale: 0.98, showCrest: true },
  'wine-velvet-candlelit': { centerY: 500, scale: 1.00, showCrest: true },
  'herbarium-pressed-ivory': { centerY: 478, scale: 0.90, showCrest: true },
  'framed-editorial': { centerY: 392, scale: 0.86, showCrest: true },
  'logo-emblem': { centerY: 460, scale: 1, showCrest: false },
};

const PURE_VECTOR_ZONE: ZoneGeometry = { centerY: 472, scale: 0.95, showCrest: true };

function CrestOverlay({
  crest,
  x,
  y,
  gold,
  accent,
  name1,
  name2,
}: {
  crest: InvitationTemplate['crest'];
  x: number;
  y: number;
  gold: string;
  accent: string;
  name1: string;
  name2: string;
}) {
  if (crest === 'none') return null;
  const i1 = (name1.trim()[0] || 'A').toUpperCase();
  const i2 = (name2.trim()[0] || 'B').toUpperCase();

  switch (crest) {
    case 'ganesha':
      return (
        <g transform={`translate(${x}, ${y})`}>
          <circle cx="0" cy="0" r="21" fill={gold} opacity="0.14" />
          <path d="M-8,-15 L0,-24 L8,-15 L6,-10 L-6,-10 Z" fill={gold} />
          <ellipse cx="-12" cy="-3" rx="6" ry="8.5" fill={gold} opacity="0.86" />
          <ellipse cx="12" cy="-3" rx="6" ry="8.5" fill={gold} opacity="0.86" />
          <circle cx="0" cy="-5" r="8.5" fill={gold} />
          <path d="M-1.5,-3 C-3,5 5,9 8,5 C9,3 7,2 5.5,3.5 C4,5 1,2 1.5,-3 Z" fill={accent} />
          <ellipse cx="0" cy="11" rx="11" ry="8.5" fill={gold} opacity="0.92" />
          <path d="M-13,14 Q0,22 13,14" stroke={accent} strokeWidth="2" fill="none" />
        </g>
      );
    case 'crescent':
      return (
        <g transform={`translate(${x}, ${y})`}>
          <path d="M6,-16 A16,16 0 1,0 18,10 A12,12 0 1,1 6,-16 Z" fill={gold} />
          <polygon points="10,-8 11.5,-3 16,-3 12.5,0 14,5 10,2 6,5 7.5,0 4,-3 8.5,-3" fill={gold} />
        </g>
      );
    case 'cross':
      return (
        <g transform={`translate(${x}, ${y})`}>
          <circle cx="0" cy="0" r="18" stroke={gold} strokeWidth="1.2" fill="none" opacity="0.5" />
          <rect x="-2" y="-16" width="4" height="32" rx="1.5" fill={gold} />
          <rect x="-11" y="-7.5" width="22" height="4" rx="1.5" fill={gold} />
          <circle cx="0" cy="-5.5" r="3" fill={accent} />
        </g>
      );
    case 'hearth-25':
      return (
        <g transform={`translate(${x}, ${y})`}>
          <circle cx="0" cy="0" r="21" stroke={gold} strokeWidth="1.6" fill="none" />
          <circle cx="0" cy="0" r="16.5" stroke={gold} strokeWidth="0.8" strokeDasharray="3 2" fill="none" />
          <text
            x="0"
            y="6"
            textAnchor="middle"
            fill={gold}
            fontFamily="Cinzel, Georgia, serif"
            fontSize="16.5"
            fontWeight="700"
          >
            25
          </text>
        </g>
      );
    case 'dhol':
      return (
        <g transform={`translate(${x}, ${y})`}>
          <ellipse cx="0" cy="0" rx="15" ry="10" fill={gold} opacity="0.92" />
          <ellipse cx="-14" cy="0" rx="3.8" ry="10" fill={accent} />
          <ellipse cx="14" cy="0" rx="3.8" ry="10" fill={accent} />
          <path d="M-8,-8 L-2,8 M0,-9 L6,8 M7,-8 L11,7" stroke="#FFF8EA" strokeWidth="1.3" />
        </g>
      );
    case 'kalash':
      return (
        <g transform={`translate(${x}, ${y})`}>
          <path d="M-11,-7 Q0,-19 11,-7" fill="#4E8744" />
          <circle cx="0" cy="-9" r="6" fill="#8C5328" />
          <path d="M-9.5,-3 L9.5,-3 L12,9 Q0,17 -12,9 Z" fill={gold} />
          <rect x="-7.5" y="-5" width="15" height="3" rx="1.5" fill={accent} />
        </g>
      );
    case 'monogram':
      return (
        <g transform={`translate(${x}, ${y})`}>
          <circle cx="0" cy="0" r="22" stroke={gold} strokeWidth="1.5" fill="none" />
          <circle cx="0" cy="0" r="18" stroke={gold} strokeWidth="0.7" fill="none" />
          <text
            x="0"
            y="5"
            textAnchor="middle"
            fill={gold}
            fontFamily="Cinzel, Georgia, serif"
            fontSize="14"
            fontWeight="700"
          >
            {i1}&amp;{i2}
          </text>
        </g>
      );
    case 'lotus':
      return (
        <g transform={`translate(${x}, ${y})`}>
          <path d="M0,-15 C7,-9 9,-2 0,8.5 C-9,-2 -7,-9 0,-15 Z" fill={accent} />
          <path d="M-4,-11 C-14,-9 -17,0 -4,7.5 C-2,2 -2,-5 -4,-11 Z" fill={gold} opacity="0.88" />
          <path d="M4,-11 C14,-9 17,0 4,7.5 C2,2 2,-5 4,-11 Z" fill={gold} opacity="0.88" />
        </g>
      );
    case 'rings':
    default:
      return (
        <g transform={`translate(${x}, ${y})`}>
          <circle cx="-7" cy="2" r="9" stroke={gold} strokeWidth="2.1" fill="none" />
          <circle cx="7" cy="2" r="9" stroke={gold} strokeWidth="2.1" fill="none" />
          <polygon points="-7,-11 -3.5,-7.5 -7,-4 -10.5,-7.5" fill="#FFF" stroke={gold} strokeWidth="0.9" />
        </g>
      );
  }
}

function FlourishDivider({
  x,
  y,
  halfWidth = 108,
  gapHalfWidth = 14,
  showCenterDiamond = true,
  color,
}: {
  x: number;
  y: number;
  halfWidth?: number;
  gapHalfWidth?: number;
  showCenterDiamond?: boolean;
  color: string;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <line x1={-halfWidth} y1="0" x2={-gapHalfWidth} y2="0" stroke={color} strokeWidth="1.15" opacity="0.86" />
      <line x1={gapHalfWidth} y1="0" x2={halfWidth} y2="0" stroke={color} strokeWidth="1.15" opacity="0.86" />
      <path d={`M${-halfWidth},0 Q${-halfWidth + 9},-5.5 ${-halfWidth + 16},0 Q${-halfWidth + 9},5.5 ${-halfWidth},0 Z`} fill={color} opacity="0.78" />
      <path d={`M${halfWidth},0 Q${halfWidth - 9},-5.5 ${halfWidth - 16},0 Q${halfWidth - 9},5.5 ${halfWidth},0 Z`} fill={color} opacity="0.78" />
      {showCenterDiamond && (
        <>
          <polygon points="0,-6 7,0 0,6 -7,0" fill="none" stroke={color} strokeWidth="1.25" />
          <circle cx="0" cy="0" r="2.1" fill={color} />
        </>
      )}
    </g>
  );
}

function HeartMarker({ x, y, scale = 1, fill, stroke }: { x: number; y: number; scale?: number; fill: string; stroke?: string }) {
  return (
    <path
      transform={`translate(${x}, ${y}) scale(${scale})`}
      d="M0,14 C0,14 -16,2 -16,-6 C-16,-12 -11,-16 -6,-16 C-2.5,-16 0,-13 0,-10 C0,-13 2.5,-16 6,-16 C11,-16 16,-12 16,-6 C16,2 0,14 0,14 Z"
      fill={fill}
      stroke={stroke}
      strokeWidth={stroke ? '1.3' : undefined}
    />
  );
}

function LogoEmblemArt({
  variant,
  gold,
  primary,
  secondary,
  i1,
  i2,
}: {
  variant: LogoVariant;
  gold: string;
  primary: string;
  secondary: string;
  i1: string;
  i2: string;
}) {
  switch (variant) {
    case 'octagon-deco':
      return (
        <g>
          <polygon
            points="0,-142 98,-98 142,0 98,98 0,142 -98,98 -142,0 -98,-98"
            fill="none"
            stroke={gold}
            strokeWidth="2.8"
          />
          <polygon
            points="0,-128 88,-88 128,0 88,88 0,128 -88,88 -128,0 -88,-88"
            fill="none"
            stroke={gold}
            strokeWidth="1"
            opacity="0.7"
          />
          <line x1="-156" y1="0" x2="-112" y2="0" stroke={gold} strokeWidth="1.8" />
          <line x1="112" y1="0" x2="156" y2="0" stroke={gold} strokeWidth="1.8" />
          <text x="-34" y="18" textAnchor="middle" fill={primary} fontFamily="Cinzel, Georgia, serif" fontSize="64" fontWeight="700">
            {i1}
          </text>
          <text x="0" y="12" textAnchor="middle" fill={gold} fontFamily="Great Vibes, cursive" fontSize="42">
            &amp;
          </text>
          <text x="36" y="18" textAnchor="middle" fill={primary} fontFamily="Cinzel, Georgia, serif" fontSize="64" fontWeight="700">
            {i2}
          </text>
        </g>
      );

    case 'mughal-seal':
      return (
        <g>
          <path
            d="M0,-148 Q58,-126 88,-80 Q118,-28 112,56 Q104,116 0,136 Q-104,116 -112,56 Q-118,-28 -88,-80 Q-58,-126 0,-148 Z"
            fill="none"
            stroke={gold}
            strokeWidth="3"
          />
          <path
            d="M0,-132 Q48,-112 74,-72 Q100,-24 94,48 Q88,100 0,118 Q-88,100 -94,48 Q-100,-24 -74,-72 Q-48,-112 0,-132 Z"
            fill="none"
            stroke={gold}
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <path d="M5,-106 A12,12 0 1,0 14,-86 A9,9 0 1,1 5,-106 Z" fill={gold} />
          <text x="0" y="16" textAnchor="middle" fill={primary} fontFamily="Great Vibes, cursive" fontSize="72">
            {i1} &amp; {i2}
          </text>
        </g>
      );

    case 'islamic-star':
      return (
        <g>
          <rect x="-94" y="-94" width="188" height="188" fill="none" stroke={gold} strokeWidth="2.5" />
          <rect
            x="-94"
            y="-94"
            width="188"
            height="188"
            transform="rotate(45)"
            fill="none"
            stroke={gold}
            strokeWidth="2.5"
          />
          <circle cx="0" cy="0" r="82" fill="none" stroke={gold} strokeWidth="1" opacity="0.65" />
          <text x="0" y="20" textAnchor="middle" fill={primary} fontFamily="Cinzel, Georgia, serif" fontSize="56" fontWeight="700">
            {i1} · {i2}
          </text>
        </g>
      );

    case 'heraldic-shield':
      return (
        <g>
          <path d="M-24,-138 L-12,-154 L0,-140 L12,-154 L24,-138 L18,-124 L-18,-124 Z" fill={gold} />
          <path
            d="M-108,-114 H108 V10 Q108,102 0,144 Q-108,102 -108,10 Z"
            fill="none"
            stroke={gold}
            strokeWidth="3.2"
          />
          <path
            d="M-94,-100 H94 V8 Q94,88 0,126 Q-94,88 -94,8 Z"
            fill="none"
            stroke={gold}
            strokeWidth="1"
            opacity="0.7"
          />
          <text x="-30" y="16" textAnchor="middle" fill={primary} fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="70" fontWeight="700">
            {i1}
          </text>
          <text x="0" y="10" textAnchor="middle" fill={gold} fontFamily="Great Vibes, cursive" fontSize="38">
            &amp;
          </text>
          <text x="32" y="16" textAnchor="middle" fill={primary} fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="70" fontWeight="700">
            {i2}
          </text>
        </g>
      );

    case 'minimal-monogram':
      return (
        <g>
          <rect x="-112" y="-132" width="224" height="264" rx="112" fill="none" stroke={gold} strokeWidth="2.6" />
          <rect x="-100" y="-120" width="200" height="240" rx="100" fill="none" stroke={secondary} strokeWidth="0.9" opacity="0.6" />
          <text x="0" y="-10" textAnchor="middle" fill={primary} fontFamily="Cinzel, Georgia, serif" fontSize="64" fontWeight="700">
            {i1}
          </text>
          <line x1="-42" y1="10" x2="42" y2="10" stroke={gold} strokeWidth="1.4" />
          <text x="0" y="68" textAnchor="middle" fill={primary} fontFamily="Cinzel, Georgia, serif" fontSize="64" fontWeight="700">
            {i2}
          </text>
        </g>
      );

    case 'wreath':
    default:
      return (
        <g>
          <circle cx="0" cy="0" r="108" stroke={gold} strokeWidth="2.6" fill="none" />
          <circle cx="0" cy="0" r="95" stroke={gold} strokeWidth="0.9" strokeDasharray="3 3" fill="none" />
          {Array.from({ length: 12 }).map((_, idx) => {
            const angle = -142 + idx * 12;
            return (
              <g key={idx} transform={`rotate(${angle}) translate(0, -118)`}>
                <ellipse cx="0" cy="0" rx="5.5" ry="11" fill={gold} opacity="0.9" />
              </g>
            );
          })}
          {Array.from({ length: 12 }).map((_, idx) => {
            const angle = 22 + idx * 12;
            return (
              <g key={`r-${idx}`} transform={`rotate(${angle}) translate(0, -118)`}>
                <ellipse cx="0" cy="0" rx="5.5" ry="11" fill={gold} opacity="0.9" />
              </g>
            );
          })}
          <text x="-28" y="18" textAnchor="middle" fill={primary} fontFamily="Cinzel, Georgia, serif" fontSize="58" fontWeight="700">
            {i1}
          </text>
          <text x="0" y="12" textAnchor="middle" fill={gold} fontFamily="Great Vibes, cursive" fontSize="38">
            &amp;
          </text>
          <text x="30" y="18" textAnchor="middle" fill={primary} fontFamily="Cinzel, Georgia, serif" fontSize="58" fontWeight="700">
            {i2}
          </text>
        </g>
      );
  }
}

export const InvitationCardArt: React.FC<InvitationCardArtProps> = ({
  template,
  values,
  customPhotoDataUrl,
  styleOverrides,
  className = '',
  svgRef,
}) => {
  const uid = useId().replace(/:/g, '');
  const {
    palette,
    layoutVariant,
    frameComposition,
    typographyMode,
    vectorArtworkStyle,
    logoVariant = 'wreath',
    headlineText,
    secondaryArtworks,
    crest,
    connectorSymbol,
    artworkSrc,
    fontStyle,
  } = template;

  const effectiveTypographyMode = styleOverrides?.typographyMode ?? typographyMode;
  const effectiveFont = styleOverrides?.fontStyle ?? fontStyle;
  const effectiveFoilPref = styleOverrides?.foilTone ?? 'auto';

  const eyebrow = getVal(template, values, 'eyebrow');
  const subtitle = getVal(template, values, 'subtitle');
  const name1 = getVal(template, values, 'name1');
  const name2 = getVal(template, values, 'name2');
  const month = getVal(template, values, 'month');
  const day = getVal(template, values, 'day');
  const dateNum = getVal(template, values, 'dateNum');
  const year = getVal(template, values, 'year');
  const time = getVal(template, values, 'time');
  const venueLabel = getVal(template, values, 'venueLabel');
  const venueName = getVal(template, values, 'venueName');
  const address1 = getVal(template, values, 'address1');
  const address2 = getVal(template, values, 'address2');
  const address3 = getVal(template, values, 'address3');

  const i1 = (name1.trim()[0] || 'A').toUpperCase();
  const i2 = (name2.trim()[0] || 'B').toUpperCase();

  const isFullBleed = frameComposition === 'full-bleed';
  const isCollage = frameComposition === 'collage-triptych';
  const isTripleCircle = frameComposition === 'triple-circle-ribbon';
  const isHalfSplit = frameComposition === 'half-split-bleed';
  const isWreathWindow = frameComposition === 'wreath-ring-window';
  const isWaxBand = frameComposition === 'wax-belly-band';
  const isPureVector = frameComposition === 'pure-vector';
  const isChandelier = isFullBleed && layoutVariant === 'chandelier-ballroom';

  const zone = isFullBleed
    ? ZONE_MAP[layoutVariant]
    : isPureVector
      ? isWaxBand
        ? { centerY: 500, scale: 0.88, showCrest: true }
        : PURE_VECTOR_ZONE
      : isWaxBand
        ? { centerY: 500, scale: 0.88, showCrest: true }
        : ZONE_MAP['framed-editorial'];
  const zoneCenterX =
    isFullBleed && layoutVariant === 'blush-pearl-drape'
      ? 248
      : isFullBleed && layoutVariant === 'noir-velvet-gold'
        ? 264
        : 270;

  // Resolve metallic foil tone with live user override support
  const hasBrightFestiveAccent = ['#C83B66', '#D82E5C', '#C83B77', '#D47318', '#D97B16', '#E68A1E', '#B3244D'].includes(
    palette.accentGold.toUpperCase()
  );
  const foilTone =
    effectiveFoilPref === 'gold'
      ? palette.isDarkCard
        ? `url(#goldFoilBright-${uid})`
        : `url(#goldFoilRich-${uid})`
      : effectiveFoilPref === 'rose-gold'
        ? `url(#roseGoldFoil-${uid})`
        : effectiveFoilPref === 'silver'
          ? `url(#silverFoil-${uid})`
          : effectiveFoilPref === 'champagne'
            ? `url(#champagneFoil-${uid})`
            : effectiveFoilPref === 'ink'
              ? palette.textPrimary
              : hasBrightFestiveAccent
                ? palette.accentGold
                : layoutVariant === 'rose-gold-marble'
                  ? `url(#roseGoldFoil-${uid})`
                  : layoutVariant === 'sheesh-mahal-mirrorwork' || layoutVariant === 'silver-wreath' || layoutVariant === 'lilac-3d-arch'
                    ? `url(#silverFoil-${uid})`
                    : layoutVariant === 'venetian-mirror-garden' || layoutVariant === 'wine-velvet-candlelit' || layoutVariant === 'herbarium-pressed-ivory'
                      ? `url(#champagneFoil-${uid})`
                      : palette.isDarkCard
                        ? `url(#goldFoilBright-${uid})`
                        : `url(#goldFoilRich-${uid})`;

  const isDarkHeartFill = effectiveFoilPref === 'ink' && !palette.isDarkCard;
  const heartNumeralColor = isDarkHeartFill
    ? '#FFFFFF'
    : effectiveFoilPref === 'silver' || palette.isDarkCard || layoutVariant === 'obsidian-peacock-foil' || layoutVariant === 'sheesh-mahal-mirrorwork' || layoutVariant === 'charcoal-liquid-gold' || layoutVariant === 'wine-velvet-candlelit'
      ? '#1B1206'
      : hasBrightFestiveAccent
        ? '#FFFFFF'
        : '#FFFFFF';

  const textDepthFilter = palette.isDarkCard
    ? `url(#foilGlow-${uid})`
    : `url(#letterpress-${uid})`;

  const displayFont =
    effectiveFont === 'pinyon-script'
      ? 'Pinyon Script, Alex Brush, Great Vibes, cursive'
      : effectiveFont === 'script-display'
        ? 'Great Vibes, Alex Brush, Cormorant Garamond, Georgia, serif'
        : effectiveFont === 'bodoni-vogue'
          ? 'Bodoni Moda, Cormorant Garamond, Georgia, serif'
          : effectiveFont === 'playfair-royal'
            ? 'Playfair Display, Cormorant Garamond, Georgia, serif'
            : effectiveFont === 'cormorant-italic'
              ? 'Cormorant Garamond, Georgia, serif'
              : 'Cinzel, Cormorant Garamond, Georgia, serif';

  const isItalicName = effectiveFont === 'cormorant-italic' || effectiveFont === 'playfair-royal';
  const isScriptName = effectiveFont === 'script-display' || effectiveFont === 'pinyon-script';
  const isVogueSerif = effectiveFont === 'bodoni-vogue';
  const baseSizeBoost = effectiveFont === 'pinyon-script' ? 12 : isScriptName ? 8 : isItalicName ? 4 : 0;

  const computeNameSize = (text: string) => {
    const len = text.trim().length;
    if (isChandelier) {
      return (len > 10 ? 22 : len > 8 ? 25 : 28) + Math.min(baseSizeBoost, 3);
    }
    if (len > 11) return 32 + baseSizeBoost;
    if (len > 9) return 38 + baseSizeBoost;
    if (len > 7) return 45 + baseSizeBoost;
    return 52 + baseSizeBoost;
  };

  const name1Size = computeNameSize(name1);
  const name2Size = computeNameSize(name2);
  const combinedNames = `${name1} & ${name2}`;
  const combinedSize = combinedNames.length > 18 ? 30 : combinedNames.length > 14 ? 35 : 40;
  const venueSize = venueName.length > 22 ? 14 : 16;

  const parsedDayNum = parseInt(dateNum, 10) || 14;
  const headline = headlineText || template.category;
  const headlineSize = headline.length > 14 ? 40 : headline.length > 10 ? 48 : 56;

  // CSS windows for framed compositions (collage-triptych, half-split, wreath, or legacy windows)
  const artworkWindowStyle: React.CSSProperties | null = isFullBleed
    ? { inset: 0 }
    : isHalfSplit
      ? { left: 0, top: 0, width: '100%', height: '48%' }
      : isWreathWindow
        ? {
            left: '25.9%',
            top: '18.8%',
            width: '48.1%',
            height: '27.1%',
            borderRadius: '9999px',
          }
        : frameComposition === 'medallion-circle'
          ? {
              left: '21.3%',
              top: '58.3%',
              width: '57.4%',
              height: '32.3%',
              borderRadius: '9999px',
            }
          : frameComposition === 'cameo-arch'
            ? {
                left: '17.6%',
                top: '56.2%',
                width: '64.8%',
                height: '37%',
                borderTopLeftRadius: '180px',
                borderTopRightRadius: '180px',
                borderBottomLeftRadius: '12px',
                borderBottomRightRadius: '12px',
              }
            : frameComposition === 'split-duotone'
              ? { left: 0, top: '54.2%', width: '100%', height: '45.8%' }
              : frameComposition === 'polaroid-keepsake'
                ? {
                    left: '20.4%',
                    top: '57.8%',
                    width: '59.2%',
                    height: '29.2%',
                    transform: 'rotate(-2deg)',
                  }
                : null;

  const timelineEvents =
    template.culture === 'Pakistani'
      ? [
          { title: 'NIKAH', sub: '06:00 PM', icon: 'crescent' as const },
          { title: 'DINNER', sub: time, icon: 'dinner' as const },
          { title: 'RUKHSATI', sub: '10:30 PM', icon: 'lantern' as const },
        ]
      : template.culture === 'Indian'
        ? [
            { title: 'BARAAT', sub: '05:30 PM', icon: 'lantern' as const },
            { title: 'PHERAS', sub: time, icon: 'rings' as const },
            { title: 'FEAST', sub: '08:30 PM', icon: 'dinner' as const },
          ]
        : [
            { title: 'CEREMONY', sub: time, icon: 'rings' as const },
            { title: 'COCKTAILS', sub: '05:30 PM', icon: 'lantern' as const },
            { title: 'DINNER', sub: '07:00 PM', icon: 'dinner' as const },
          ];

  return (
    <div
      style={{ backgroundColor: palette.surfaceBg }}
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
    >
      {/* Full-bleed or single-window image layer */}
      {artworkWindowStyle && (
        <div style={artworkWindowStyle} className="absolute overflow-hidden pointer-events-none">
          <img
            src={artworkSrc}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            loading="lazy"
            style={
              isFullBleed
                ? undefined
                : isHalfSplit
                  ? { transform: 'scale(1.22)', transformOrigin: '50% 40%' }
                  : { transform: 'scale(1.56)', transformOrigin: '50% 88%' }
            }
            className={`w-full h-full object-cover ${
              isFullBleed ? 'object-center' : isHalfSplit ? 'object-[50%_35%]' : 'object-[50%_88%]'
            }`}
          />
          {isHalfSplit && (
            <div
              className="absolute inset-x-0 bottom-0 h-[36%]"
              style={{
                background: 'linear-gradient(to top, rgba(16, 14, 12, 0.56), rgba(16, 14, 12, 0))',
              }}
            />
          )}
        </div>
      )}

      {/* Triple-Circle Ribbon Band & Medallions ("Pedro & Maria" Editorial Board) */}
      {isTripleCircle && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div
            style={{
              top: '20.6%',
              height: '12.9%',
              backgroundColor: palette.borderSecondary,
            }}
            className="absolute inset-x-0"
          />
          <div
            style={{
              left: '10.4%',
              top: '20.4%',
              width: '23.7%',
              height: '13.3%',
              borderRadius: '9999px',
            }}
            className="absolute overflow-hidden"
          >
            <img
              src={secondaryArtworks?.[0] ?? artworkSrc}
              alt=""
              loading="lazy"
              style={{ transform: 'scale(1.48)', transformOrigin: '50% 24%' }}
              className="w-full h-full object-cover"
            />
          </div>
          <div
            style={{
              left: '65.9%',
              top: '20.4%',
              width: '23.7%',
              height: '13.3%',
              borderRadius: '9999px',
            }}
            className="absolute overflow-hidden"
          >
            <img
              src={secondaryArtworks?.[1] ?? artworkSrc}
              alt=""
              loading="lazy"
              style={{ transform: 'scale(1.48)', transformOrigin: '50% 84%' }}
              className="w-full h-full object-cover"
            />
          </div>
          <div
            style={{
              left: '34.4%',
              top: '18.3%',
              width: '31.1%',
              height: '17.5%',
              borderRadius: '9999px',
            }}
            className="absolute overflow-hidden shadow-md"
          >
            <img
              src={customPhotoDataUrl || artworkSrc}
              alt=""
              loading="lazy"
              style={
                customPhotoDataUrl
                  ? undefined
                  : { transform: 'scale(1.55)', transformOrigin: '50% 84%' }
              }
              className={`w-full h-full object-cover ${customPhotoDataUrl ? 'object-top' : 'object-center'}`}
            />
          </div>
        </div>
      )}

      {/* 3-Panel Editorial Collage Triptych */}
      {isCollage && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div
            style={{
              left: '8.1%',
              top: '29.6%',
              width: '46.3%',
              height: '53.1%',
            }}
            className="absolute overflow-hidden rounded-lg"
          >
            <img
              src={artworkSrc}
              alt=""
              loading="lazy"
              style={{ transform: 'scale(1.55)', transformOrigin: '50% 86%' }}
              className="w-full h-full object-cover object-[50%_86%]"
            />
          </div>
          <div
            style={{
              left: '57.0%',
              top: '29.6%',
              width: '34.8%',
              height: '25.8%',
            }}
            className="absolute overflow-hidden rounded-lg"
          >
            <img
              src={secondaryArtworks?.[0] ?? artworkSrc}
              alt=""
              loading="lazy"
              style={{ transform: 'scale(1.52)', transformOrigin: '50% 22%' }}
              className="w-full h-full object-cover object-[50%_22%]"
            />
          </div>
          <div
            style={{
              left: '57.0%',
              top: '56.9%',
              width: '34.8%',
              height: '25.8%',
            }}
            className="absolute overflow-hidden rounded-lg"
          >
            <img
              src={secondaryArtworks?.[1] ?? artworkSrc}
              alt=""
              loading="lazy"
              style={{ transform: 'scale(1.58)', transformOrigin: '50% 88%' }}
              className="w-full h-full object-cover object-[50%_88%]"
            />
          </div>
        </div>
      )}

      {/* Optional User-Uploaded Local Couple Photo (skipped on triple-circle which puts it in center medallion) */}
      {customPhotoDataUrl && !isTripleCircle && (
        <div
          aria-hidden="true"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 68% at 50% 54%, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 96%)',
            maskImage:
              'radial-gradient(ellipse 68% 68% at 50% 54%, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 96%)',
          }}
          className="absolute inset-x-[12%] bottom-[2%] h-[42%] pointer-events-none overflow-hidden"
        >
          <img
            src={customPhotoDataUrl}
            alt="Couple portrait"
            className="w-full h-full object-cover object-top"
          />
        </div>
      )}

      {/* Razor-Sharp Vector Ornament & Typography Layer */}
      <svg
        ref={svgRef}
        viewBox="0 0 540 960"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full"
        role="img"
        aria-label={`${name1} and ${name2} ${template.category} invitation`}
      >
        <defs>
          {/* Specular Metallic Gold Foil Gradients */}
          <linearGradient id={`goldFoilRich-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#946822" />
            <stop offset="28%" stopColor="#D6A44A" />
            <stop offset="52%" stopColor="#F5DE93" />
            <stop offset="76%" stopColor="#BA8530" />
            <stop offset="100%" stopColor="#7F5518" />
          </linearGradient>

          <linearGradient id={`goldFoilBright-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C99944" />
            <stop offset="30%" stopColor="#FFF0B2" />
            <stop offset="55%" stopColor="#DFB158" />
            <stop offset="80%" stopColor="#FCE79D" />
            <stop offset="100%" stopColor="#B88635" />
          </linearGradient>

          <linearGradient id={`silverFoil-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6D7784" />
            <stop offset="28%" stopColor="#E9EEF4" />
            <stop offset="52%" stopColor="#9DA7B4" />
            <stop offset="80%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#636E7C" />
          </linearGradient>

          <linearGradient id={`roseGoldFoil-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9C6058" />
            <stop offset="28%" stopColor="#E5B2A8" />
            <stop offset="54%" stopColor="#F7D8CE" />
            <stop offset="78%" stopColor="#C98A7F" />
            <stop offset="100%" stopColor="#8C4F4A" />
          </linearGradient>

          <linearGradient id={`champagneFoil-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B7355" />
            <stop offset="30%" stopColor="#DEC8A4" />
            <stop offset="55%" stopColor="#F3E6CE" />
            <stop offset="80%" stopColor="#C4A67D" />
            <stop offset="100%" stopColor="#7C6345" />
          </linearGradient>

          {/* Subtle Embossed Metallic Glow & Letterpress Depth Filters */}
          <filter id={`foilGlow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="1.4" stdDeviation="2.2" floodColor="#000000" floodOpacity="0.62" />
            <feDropShadow dx="0" dy="0" stdDeviation="0.9" floodColor="#FFE4A3" floodOpacity="0.22" />
          </filter>

          <filter id={`letterpress-${uid}`} x="-12%" y="-12%" width="124%" height="124%">
            <feDropShadow dx="0" dy="0.8" stdDeviation="0.4" floodColor="#FFFFFF" floodOpacity="0.55" />
          </filter>

          {/* Ambient Parchment Vignette & Linen Paper Micro-Grain for Pure-Vector Cards */}
          <radialGradient id={`parchmentVignette-${uid}`} cx="50%" cy="46%" r="64%">
            <stop offset="0%" stopColor={palette.isDarkCard ? '#FFFFFF' : '#FFFFFF'} stopOpacity={palette.isDarkCard ? '0.07' : '0.32'} />
            <stop offset="68%" stopColor={palette.surfaceBg} stopOpacity="0" />
            <stop offset="100%" stopColor={palette.isDarkCard ? '#000000' : palette.borderPrimary} stopOpacity={palette.isDarkCard ? '0.38' : '0.12'} />
          </radialGradient>

          <pattern id={`paperGrain-${uid}`} width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.45" fill={palette.isDarkCard ? '#FFFFFF' : '#8C7A65'} opacity={palette.isDarkCard ? '0.04' : '0.045'} />
            <circle cx="4" cy="4" r="0.4" fill={palette.isDarkCard ? '#000000' : '#5E4F3D'} opacity="0.035" />
          </pattern>

          {/* Sindhi Ajrak Block-Print Border Pattern */}
          <pattern id={`ajrak-${uid}`} width="48" height="48" patternUnits="userSpaceOnUse">
            <rect width="48" height="48" fill={palette.borderPrimary} />
            <path d="M24,2 L46,24 L24,46 L2,24 Z" fill={palette.borderSecondary} stroke="#FBF4E4" strokeWidth="1.2" />
            <polygon points="24,9 28,20 39,24 28,28 24,39 20,28 9,24 20,20" fill="#FBF4E4" />
            <circle cx="24" cy="24" r="3.8" fill={palette.borderPrimary} />
            <circle cx="0" cy="0" r="3" fill="#FBF4E4" opacity="0.85" />
            <circle cx="48" cy="0" r="3" fill="#FBF4E4" opacity="0.85" />
            <circle cx="0" cy="48" r="3" fill="#FBF4E4" opacity="0.85" />
            <circle cx="48" cy="48" r="3" fill="#FBF4E4" opacity="0.85" />
          </pattern>

          {/* Lahori Qaleen Woven Pattern */}
          <pattern id={`qaleen-${uid}`} width="52" height="52" patternUnits="userSpaceOnUse">
            <rect width="52" height="52" fill={palette.borderPrimary} />
            <path d="M26,4 Q40,14 48,26 Q40,38 26,48 Q12,38 4,26 Q12,14 26,4 Z" fill={palette.borderSecondary} stroke={palette.accentGold} strokeWidth="1.3" />
            <circle cx="26" cy="26" r="8" fill="none" stroke={palette.accentGold} strokeWidth="1.3" />
            <circle cx="26" cy="26" r="3" fill={palette.accentGold} />
            <circle cx="6" cy="6" r="2.2" fill={palette.accentGold} opacity="0.8" />
            <circle cx="46" cy="6" r="2.2" fill={palette.accentGold} opacity="0.8" />
            <circle cx="6" cy="46" r="2.2" fill={palette.accentGold} opacity="0.8" />
            <circle cx="46" cy="46" r="2.2" fill={palette.accentGold} opacity="0.8" />
          </pattern>

          {/* Phool Patti Pakistani Truck Art Pattern */}
          <pattern id={`truck-${uid}`} width="56" height="56" patternUnits="userSpaceOnUse">
            <rect width="56" height="56" fill={palette.borderPrimary} />
            <polygon points="0,0 28,13 56,0 43,28 56,56 28,43 0,56 13,28" fill={palette.borderSecondary} opacity="0.95" />
            <circle cx="28" cy="28" r="12" fill="#F7B32B" stroke="#FFF9EA" strokeWidth="1.6" />
            <circle cx="28" cy="28" r="5.5" fill="#E62E5C" />
            <circle cx="28" cy="9" r="3.2" fill="#FFF9EA" />
            <circle cx="28" cy="47" r="3.2" fill="#FFF9EA" />
            <circle cx="9" cy="28" r="3.2" fill="#FFF9EA" />
            <circle cx="47" cy="28" r="3.2" fill="#FFF9EA" />
          </pattern>
        </defs>

        {/* Soft Tactile Paper Grain & Radial Vignette on Pure-Vector Heritage Cards */}
        {isPureVector && (
          <g pointerEvents="none">
            <rect x="0" y="0" width="540" height="960" fill={`url(#paperGrain-${uid})`} />
            <rect x="0" y="0" width="540" height="960" fill={`url(#parchmentVignette-${uid})`} />
          </g>
        )}

        {/* --- BESPOKE PURE-VECTOR HERITAGE ARTWORK SYSTEMS --- */}
        {isPureVector && vectorArtworkStyle === 'truck-art-rich' && (
          <g>
            {/* Outer Chamakpatti Phool Patti Border */}
            <path fillRule="evenodd" d="M0,0 H540 V960 H0 Z M48,48 V912 H492 V48 Z" fill={`url(#truck-${uid})`} />
            <rect x="48" y="48" width="444" height="864" fill="none" stroke="#FFF9E6" strokeWidth="3" />
            <rect x="58" y="58" width="424" height="844" fill="none" stroke={palette.accentGold} strokeWidth="2" />

            {/* Top Peacock & Lotus Crown Arch */}
            <path d="M58,58 H482 V170 Q400,115 270,152 Q140,115 58,170 Z" fill={palette.borderPrimary} />
            <path d="M58,170 Q140,115 270,152 Q400,115 482,170" fill="none" stroke={palette.accentGold} strokeWidth="3.5" />
            {/* Center Lotus Sunburst */}
            <g transform="translate(270, 108)">
              <circle cx="0" cy="0" r="34" fill="#F7B32B" stroke="#FFF9E6" strokeWidth="2.5" />
              <path d="M0,-28 C12,-14 14,2 0,18 C-14,2 -12,-14 0,-28 Z" fill="#E62E5C" />
              <path d="M-8,-18 C-26,-16 -30,2 -8,14 Z" fill="#00A896" stroke="#FFF9E6" strokeWidth="1" />
              <path d="M8,-18 C26,-16 30,2 8,14 Z" fill="#00A896" stroke="#FFF9E6" strokeWidth="1" />
            </g>
            {/* Dangling Brass Bells & Colorful Paranda Tassels */}
            {[110, 175, 270, 365, 430].map((tx, idx) => (
              <g key={tx} transform={`translate(${tx}, ${idx === 2 ? 152 : idx % 2 === 1 ? 136 : 156})`}>
                <line x1="0" y1="0" x2="0" y2="26" stroke={palette.accentGold} strokeWidth="2" />
                <circle cx="0" cy="26" r="4" fill="#FFF9E6" />
                <polygon
                  points="0,30 -9,48 9,48"
                  fill={idx % 2 === 0 ? '#E62E5C' : '#F7B32B'}
                />
              </g>
            ))}

            {/* Bottom Truck-Art Lotus & Geometric Floral Garden */}
            <path d="M58,765 Q165,730 270,765 Q375,730 482,765 V902 H58 Z" fill={palette.borderSecondary} opacity="0.14" />
            <g transform="translate(270, 825)">
              {[-145, -75, 0, 75, 145].map((rx, idx) => (
                <g key={rx} transform={`translate(${rx}, ${idx === 2 ? -14 : idx % 2 === 1 ? 6 : -4})`}>
                  <circle cx="0" cy="0" r={idx === 2 ? 32 : 22} fill={idx % 2 === 0 ? '#F7B32B' : '#00A896'} stroke="#FFF9E6" strokeWidth="2" />
                  <circle cx="0" cy="0" r={idx === 2 ? 16 : 10} fill="#E62E5C" />
                  <circle cx="0" cy="0" r="5" fill="#FFF9E6" />
                </g>
              ))}
            </g>
          </g>
        )}

        {isPureVector && vectorArtworkStyle === 'ajrak-kakar' && (
          <g>
            <path fillRule="evenodd" d="M0,0 H540 V960 H0 Z M56,56 V904 H484 V56 Z" fill={`url(#ajrak-${uid})`} />
            <rect x="56" y="56" width="428" height="848" fill="none" stroke={palette.accentGold} strokeWidth="3" />
            <rect x="68" y="68" width="404" height="824" fill="none" stroke={palette.borderPrimary} strokeWidth="2" />
            <rect x="76" y="76" width="388" height="808" fill="none" stroke={palette.accentGold} strokeWidth="1" />
            {/* Carved Corner Badam Spandrels */}
            {[
              'M76,76 H172 Q122,126 76,172 Z',
              'M464,76 H368 Q418,126 464,172 Z',
              'M76,884 H172 Q122,834 76,788 Z',
              'M464,884 H368 Q418,834 464,788 Z',
            ].map((d, i) => (
              <path key={i} d={d} fill={palette.borderSecondary} stroke={palette.accentGold} strokeWidth="1.5" />
            ))}
            {/* Center Pointed Mihrab Crest Line */}
            <path
              d="M96,860 V190 Q96,130 270,104 Q444,130 444,190 V860 Z"
              fill="none"
              stroke={palette.borderPrimary}
              strokeWidth="2.2"
            />
          </g>
        )}

        {isPureVector && vectorArtworkStyle === 'qaleen-mehrab' && (
          <g>
            {/* Outer Braided Fringe Edges */}
            {Array.from({ length: 27 }).map((_, i) => (
              <g key={i}>
                <line x1={12 + i * 20} y1="0" x2={12 + i * 20} y2="18" stroke={palette.accentGold} strokeWidth="2" opacity="0.65" />
                <line x1={12 + i * 20} y1="942" x2={12 + i * 20} y2="960" stroke={palette.accentGold} strokeWidth="2" opacity="0.65" />
              </g>
            ))}
            <path fillRule="evenodd" d="M0,18 H540 V942 H0 Z M54,68 V892 H486 V68 Z" fill={`url(#qaleen-${uid})`} />
            <rect x="54" y="68" width="432" height="824" fill="none" stroke={palette.accentGold} strokeWidth="3.2" />
            <rect x="66" y="80" width="408" height="800" fill="none" stroke={palette.borderPrimary} strokeWidth="1.5" />
            {/* Persian Lachak Corner Spandrels & Toranj Medallion */}
            {[
              'M66,80 H190 Q116,135 66,204 Z',
              'M474,80 H350 Q424,135 474,204 Z',
              'M66,880 H190 Q116,825 66,756 Z',
              'M474,880 H350 Q424,825 474,756 Z',
            ].map((d, i) => (
              <path key={i} d={d} fill={palette.borderPrimary} stroke={palette.accentGold} strokeWidth="1.8" />
            ))}
            <path
              d="M270,104 C335,130 432,175 432,265 V695 C432,785 335,830 270,856 C205,830 108,785 108,695 V265 C108,175 205,130 270,104 Z"
              fill="none"
              stroke={palette.accentGold}
              strokeWidth="2.4"
            />
          </g>
        )}

        {isPureVector && vectorArtworkStyle === 'botanical-corner' && (
          <g>
            <rect x="24" y="24" width="492" height="912" rx="10" fill="none" stroke={palette.accentGold} strokeWidth="2.2" />
            <rect x="34" y="34" width="472" height="892" rx="6" fill="none" stroke={palette.accentGold} strokeWidth="0.8" />
            {/* Top-Left Eucalyptus & Blossom Spray */}
            <g transform="translate(56, 56)">
              <path d="M0,0 Q55,35 128,44 M0,0 Q34,64 42,140" fill="none" stroke={palette.borderSecondary} strokeWidth="2.2" />
              <ellipse cx="44" cy="24" rx="14" ry="8" transform="rotate(-20 44 24)" fill={palette.borderSecondary} opacity="0.85" />
              <ellipse cx="82" cy="36" rx="13" ry="7" transform="rotate(14 82 36)" fill={palette.borderSecondary} opacity="0.75" />
              <ellipse cx="118" cy="43" rx="11" ry="6" fill={palette.borderSecondary} opacity="0.65" />
              <ellipse cx="22" cy="54" rx="8" ry="14" transform="rotate(-24 22 54)" fill={palette.borderSecondary} opacity="0.85" />
              <ellipse cx="36" cy="96" rx="7" ry="13" transform="rotate(10 36 96)" fill={palette.borderSecondary} opacity="0.75" />
              <circle cx="14" cy="14" r="16" fill={palette.borderPrimary} opacity="0.92" />
              <circle cx="14" cy="14" r="8" fill={palette.accentGold} opacity="0.9" />
            </g>
            {/* Mirrored Bottom-Right Spray */}
            <g transform="translate(484, 904) rotate(180)">
              <path d="M0,0 Q55,35 128,44 M0,0 Q34,64 42,140" fill="none" stroke={palette.borderSecondary} strokeWidth="2.2" />
              <ellipse cx="44" cy="24" rx="14" ry="8" transform="rotate(-20 44 24)" fill={palette.borderSecondary} opacity="0.85" />
              <ellipse cx="82" cy="36" rx="13" ry="7" transform="rotate(14 82 36)" fill={palette.borderSecondary} opacity="0.75" />
              <ellipse cx="22" cy="54" rx="8" ry="14" transform="rotate(-24 22 54)" fill={palette.borderSecondary} opacity="0.85" />
              <ellipse cx="36" cy="96" rx="7" ry="13" transform="rotate(10 36 96)" fill={palette.borderSecondary} opacity="0.75" />
              <circle cx="14" cy="14" r="16" fill={palette.borderPrimary} opacity="0.92" />
              <circle cx="14" cy="14" r="8" fill={palette.accentGold} opacity="0.9" />
            </g>
          </g>
        )}

        {isPureVector && vectorArtworkStyle === 'deco-curtain' && (
          <g>
            {/* Stage Velvet Drapes */}
            <path d="M0,0 H190 Q95,120 56,310 Q32,480 48,960 H0 Z" fill={palette.borderSecondary} opacity="0.85" />
            <path d="M540,0 H350 Q445,120 484,310 Q508,480 492,960 H540 Z" fill={palette.borderSecondary} opacity="0.85" />
            <path d="M0,0 Q135,125 270,74 Q405,125 540,0 V26 Q405,152 270,100 Q135,152 0,26 Z" fill={palette.borderSecondary} />
            {/* Gold Art Deco Inner Frame */}
            <rect x="44" y="44" width="452" height="872" rx="12" fill="none" stroke={palette.accentGold} strokeWidth="2.2" />
            <rect x="54" y="54" width="432" height="852" rx="8" fill="none" stroke={palette.accentGold} strokeWidth="0.9" opacity="0.7" />
              {/* Starburst Chandelier Crown */}
            <g transform="translate(270, 128)">
              <line x1="0" y1="-84" x2="0" y2="-28" stroke={foilTone} strokeWidth="2" />
              <path d="M-46,-26 H46 L28,6 H-28 Z" fill="none" stroke={foilTone} strokeWidth="2" />
              {[-34, -17, 0, 17, 34].map((lx) => (
                <g key={lx} transform={`translate(${lx}, 14)`}>
                  <line x1="0" y1="-8" x2="0" y2="8" stroke={foilTone} strokeWidth="1.2" />
                  <circle cx="0" cy="11" r="6" fill="#FFE7A0" opacity="0.22" />
                  <circle cx="0" cy="11" r="2.8" fill={foilTone} />
                </g>
              ))}
            </g>
            {/* Delicate Art Deco Corner Fans */}
            {[
              { tx: 66, ty: 896, r: 0 },
              { tx: 474, ty: 896, r: -90 },
            ].map((cf, i) => (
              <g key={i} transform={`translate(${cf.tx}, ${cf.ty}) rotate(${cf.r})`} opacity="0.65">
                <path d="M0,0 L0,-34 M0,0 L17,-30 M0,0 L30,-17 M0,0 L34,0" stroke={foilTone} strokeWidth="1" />
                <path d="M0,-24 A24,24 0 0,1 24,0" fill="none" stroke={foilTone} strokeWidth="1.1" />
              </g>
            ))}
          </g>
        )}

        {/* EMERALD POCKET LASER-GATE FOLDER (Inspiration Board Style) */}
        {isPureVector && vectorArtworkStyle === 'emerald-pocket-gate' && (
          <g>
            {/* Outer Jewel-Toned Laser Gate Pocket Jacket */}
            <rect x="0" y="0" width="540" height="960" fill={palette.borderPrimary} />
            <rect x="0" y="0" width="540" height="960" fill={`url(#qaleen-${uid})`} opacity="0.22" />
            {/* Left & Right Die-Cut Jharokha Gate Doors */}
            <path d="M0,120 H88 Q108,210 74,300 Q108,390 74,480 Q108,570 74,660 Q108,750 88,840 H0 Z" fill={palette.borderSecondary} stroke={foilTone} strokeWidth="2.2" />
            <path d="M540,120 H452 Q432,210 466,300 Q432,390 466,480 Q432,570 466,660 Q432,750 452,840 H540 Z" fill={palette.borderSecondary} stroke={foilTone} strokeWidth="2.2" />
            {/* Central Luminous Ivory Arch Insert */}
            <path d="M58,908 V176 Q142,148 190,104 Q236,70 270,56 Q304,70 350,104 Q398,148 482,176 V908 Z" fill={palette.surfaceBg} stroke={foilTone} strokeWidth="3.2" />
            <path d="M72,894 V188 Q150,162 194,120 Q236,88 270,74 Q304,88 346,120 Q390,162 468,188 V894 Z" fill="none" stroke={foilTone} strokeWidth="1.2" />
            {/* Silk Brass Tassel Fold Accent on Right Gate Flap */}
            <g transform="translate(476, 480)">
              <circle cx="0" cy="0" r="14" fill={foilTone} />
              <line x1="0" y1="14" x2="0" y2="56" stroke={foilTone} strokeWidth="2.4" />
              <polygon points="0,56 -11,96 11,96" fill={foilTone} />
            </g>
          </g>
        )}

        {/* SCULPTURAL TILTED INVITATION SUITE (Flatlay Layered Stationery Stack) */}
        {isPureVector && vectorArtworkStyle === 'mirror-tilted-suite' && (
          <g>
            <rect x="0" y="0" width="540" height="960" fill={palette.surfaceSecondary} />
            {/* Tilted Jewel Companion Card Behind */}
            <g transform="translate(262, 474) rotate(-5.5)">
              <rect x="-215" y="-422" width="430" height="844" rx="14" fill={palette.borderPrimary} />
              <rect x="-200" y="-407" width="400" height="814" rx="10" fill="none" stroke={foilTone} strokeWidth="1.8" opacity="0.85" />
            </g>
            {/* Elevated Main Ivory / Velvet Stationery Card */}
            <rect x="64" y="54" width="424" height="854" rx="12" fill={palette.surfaceBg} stroke={foilTone} strokeWidth="2.6" />
            <rect x="78" y="68" width="396" height="826" rx="8" fill="none" stroke={foilTone} strokeWidth="1" />
            <path d="M108,144 Q188,88 270,88 Q352,88 432,144" fill="none" stroke={foilTone} strokeWidth="1.5" />
            <path d="M108,818 Q188,874 270,874 Q352,874 432,818" fill="none" stroke={foilTone} strokeWidth="1.5" />
          </g>
        )}

        {/* WAX SEAL + BELLY BAND RIBBON ACCENT (Both pure-vector & framed-editorial) */}
        {isWaxBand && (
          <g>
            <rect x="26" y="26" width="488" height="908" rx="12" fill="none" stroke={foilTone} strokeWidth="2.2" />
            <rect x="38" y="38" width="464" height="884" rx="8" fill="none" stroke={foilTone} strokeWidth="0.9" />
            {/* Horizontal Silk Belly Band */}
            <rect x="26" y="106" width="488" height="62" fill={palette.borderSecondary} />
            <line x1="26" y1="112" x2="514" y2="112" stroke={foilTone} strokeWidth="1.4" />
            <line x1="26" y1="162" x2="514" y2="162" stroke={foilTone} strokeWidth="1.4" />
            {/* Dimensional Sculpted Metallic Wax Seal */}
            <g transform="translate(270, 137)">
              <circle cx="2" cy="4" r="37" fill="#000000" opacity="0.22" />
              <path d="M0,-36 C12,-35 20,-38 28,-27 C36,-17 37,-6 35,7 C33,19 29,28 17,34 C5,39 -8,38 -20,32 C-31,26 -37,15 -36,2 C-35,-11 -35,-21 -25,-29 C-16,-36 -8,-37 0,-36 Z" fill={foilTone} stroke="#7A541C" strokeWidth="1.2" />
              <circle cx="0" cy="0" r="24" fill="none" stroke="#FFF4CE" strokeWidth="1" opacity="0.7" />
              <text x="0" y="6" textAnchor="middle" fill="#462B09" fontFamily="Cinzel, Georgia, serif" fontSize="16" fontWeight="700">
                {i1}&amp;{i2}
              </text>
            </g>
          </g>
        )}

        {/* TRIPLE-CIRCLE RIBBON ("Pedro & Maria" Save the Date) */}
        {isTripleCircle && (
          <g>
            <rect x="20" y="20" width="500" height="920" rx="12" fill="none" stroke={foilTone} strokeWidth="2" />
            <text x="270" y="84" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="15" fontWeight="700" letterSpacing="2.8">
              {eyebrow}
            </text>
            <text x="270" y="138" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="30" fontWeight="700" letterSpacing="3.2">
              {headline}
            </text>
            {/* Rings around the 3 circular medallions */}
            <circle cx="120" cy="260" r="64" fill="none" stroke={foilTone} strokeWidth="3.2" />
            <circle cx="420" cy="260" r="64" fill="none" stroke={foilTone} strokeWidth="3.2" />
            <circle cx="270" cy="260" r="84" fill="none" stroke={foilTone} strokeWidth="4.2" />
            <circle cx="270" cy="260" r="91" fill="none" stroke={foilTone} strokeWidth="1" />

            {/* Lower Couple Typography & Horizontal Date Strip */}
            <text x="270" y="420" textAnchor="middle" fill={palette.textPrimary} fontFamily="Great Vibes, cursive" fontSize="50">
              {name1} &amp; {name2}
            </text>
            <text x="270" y="462" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="15.5" fontStyle="italic" fontWeight="600">
              {subtitle}
            </text>
            <text x="270" y="514" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="22" fontWeight="700" letterSpacing="3">
              {year}
            </text>
            <g transform="translate(0, 536)">
              <line x1="100" y1="0" x2="220" y2="0" stroke={foilTone} strokeWidth="1.2" />
              <line x1="320" y1="0" x2="440" y2="0" stroke={foilTone} strokeWidth="1.2" />
              <line x1="100" y1="42" x2="220" y2="42" stroke={foilTone} strokeWidth="1.2" />
              <line x1="320" y1="42" x2="440" y2="42" stroke={foilTone} strokeWidth="1.2" />
              <text x="160" y="26" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="14.5" fontWeight="700" letterSpacing="1.6">
                {day}
              </text>
              <text x="270" y="34" textAnchor="middle" fill={foilTone} fontFamily="Cinzel, Georgia, serif" fontSize="42" fontWeight="700">
                {dateNum}
              </text>
              <text x="380" y="26" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="14.5" fontWeight="700" letterSpacing="1.6">
                {time}
              </text>
            </g>
            <text x="270" y="618" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cinzel, Georgia, serif" fontSize="16" fontWeight="700" letterSpacing="3.4">
              {month}
            </text>
            <line x1="150" y1="652" x2="390" y2="652" stroke={foilTone} strokeWidth="1" opacity="0.7" />
            <text x="270" y="698" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="17" fontWeight="700" letterSpacing="1.8">
              {venueName}
            </text>
            <text x="270" y="728" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14.5" fontWeight="600">
              {address1}
            </text>
            <text x="270" y="750" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14.5" fontWeight="600">
              {address2}
            </text>
            <CrestOverlay crest={crest} x={270} y={830} gold={palette.accentGold} accent={palette.textPrimary} name1={name1} name2={name2} />
          </g>
        )}

        {/* HALF-SPLIT BLEED EDITORIAL ("25 years" Modern Half-Bleed Photo Split) */}
        {isHalfSplit && (
          <g>
            {/* Large Translucent 25 + Script "years" across Upper Photo */}
            <text x="270" y="366" textAnchor="middle" fill="#FFFFFF" opacity="0.88" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="156" fontWeight="600" letterSpacing="6">
              25
            </text>
            <text x="270" y="422" textAnchor="middle" fill="#FFFFFF" fontFamily="Great Vibes, cursive" fontSize="66">
              years
            </text>
            {/* Crisp Clean Bottom Editorial Half */}
            <line x1="0" y1="461" x2="540" y2="461" stroke={foilTone} strokeWidth="3" />
            <text x="270" y="516" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14.5" fontWeight="700" letterSpacing="2">
              {eyebrow}
            </text>
            <text x="270" y="576" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize={combinedSize} fontWeight="700" letterSpacing="3">
              {name1} &amp; {name2}
            </text>
            <text x="270" y="636" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="16" fontWeight="700" letterSpacing="3.4">
              {month} {year}
            </text>
            <g transform="translate(0, 660)">
              <line x1="90" y1="0" x2="215" y2="0" stroke={foilTone} strokeWidth="1.2" />
              <line x1="325" y1="0" x2="450" y2="0" stroke={foilTone} strokeWidth="1.2" />
              <line x1="90" y1="46" x2="215" y2="46" stroke={foilTone} strokeWidth="1.2" />
              <line x1="325" y1="46" x2="450" y2="46" stroke={foilTone} strokeWidth="1.2" />
              <text x="152" y="29" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="16" fontWeight="700" letterSpacing="1.8">
                {day}
              </text>
              <text x="270" y="38" textAnchor="middle" fill={foilTone} fontFamily="Cinzel, Georgia, serif" fontSize="44" fontWeight="700">
                {dateNum}
              </text>
              <text x="388" y="29" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="16" fontWeight="700" letterSpacing="1.8">
                {time}
              </text>
            </g>
            <text x="270" y="766" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="18" fontWeight="700" letterSpacing="1.8">
              {venueName}
            </text>
            <text x="270" y="796" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14.5" fontWeight="600">
              {address1} · {address2}
            </text>
            <text x="270" y="852" textAnchor="middle" fill={foilTone} fontFamily="Great Vibes, cursive" fontSize="28">
              With Love &amp; Gratitude
            </text>
          </g>
        )}

        {/* WREATH RING PORTRAIT WINDOW ("Jonathan & Rachelle" Save the Date) */}
        {isWreathWindow && (
          <g>
            <rect x="24" y="24" width="492" height="912" rx="12" fill="none" stroke={foilTone} strokeWidth="2" />
            <text x="270" y="96" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cinzel, Georgia, serif" fontSize="18" fontWeight="700" letterSpacing="4">
              {headline}
            </text>
            <text x="270" y="126" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" fontWeight="600" letterSpacing="2">
              {eyebrow}
            </text>
            {/* Circular Floral & Olive Wreath Ring */}
            <circle cx="270" cy="310" r="132" fill="none" stroke={foilTone} strokeWidth="3.2" />
            <circle cx="270" cy="310" r="142" fill="none" stroke={palette.borderSecondary} strokeWidth="1.1" strokeDasharray="4 4" />
            {Array.from({ length: 24 }).map((_, idx) => {
              const angle = idx * 15;
              return (
                <g key={idx} transform={`translate(270, 310) rotate(${angle}) translate(0, -140)`}>
                  <ellipse cx="0" cy="0" rx="5.5" ry="12" transform="rotate(25)" fill={palette.borderSecondary} opacity="0.88" />
                  {idx % 6 === 0 && (
                    <circle cx="0" cy="0" r="9" fill={palette.surfaceBg} stroke={foilTone} strokeWidth="1.5" />
                  )}
                </g>
              );
            })}
            <text x="270" y="544" textAnchor="middle" fill={palette.textPrimary} fontFamily={displayFont} fontStyle={isItalicName ? 'italic' : 'normal'} fontSize={name1Size + 4} fontWeight="700" letterSpacing="1.6">
              {name1}
            </text>
            <text x="270" y="582" textAnchor="middle" fill={foilTone} fontFamily="Great Vibes, cursive" fontSize="34">
              and
            </text>
            <text x="270" y="628" textAnchor="middle" fill={palette.textPrimary} fontFamily={displayFont} fontStyle={isItalicName ? 'italic' : 'normal'} fontSize={name2Size + 4} fontWeight="700" letterSpacing="1.6">
              {name2}
            </text>
            <line x1="130" y1="658" x2="410" y2="658" stroke={foilTone} strokeWidth="1.2" />
            <text x="270" y="698" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="22" fontWeight="700" letterSpacing="2.8">
              {dateNum} · {month.slice(0, 3)} · {year}
            </text>
            <text x="270" y="730" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="15" fontWeight="700" letterSpacing="2">
              {day} · {time}
            </text>
            <text x="270" y="778" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="16" fontWeight="700" letterSpacing="1.6">
              {venueName}
            </text>
            <text x="270" y="804" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14" fontWeight="600">
              {address1}, {address2}
            </text>
          </g>
        )}

        {/* --- COLLAGE TRIPTYCH MATBOARD FRAMES --- */}
        {isCollage && (
          <g>
            <rect x="20" y="20" width="500" height="920" rx="14" fill="none" stroke={foilTone} strokeWidth="2" />
            <rect x="44" y="284" width="250" height="510" rx="8" fill="none" stroke={foilTone} strokeWidth="2.5" />
            <rect x="308" y="284" width="188" height="248" rx="8" fill="none" stroke={foilTone} strokeWidth="2.5" />
            <rect x="308" y="546" width="188" height="248" rx="8" fill="none" stroke={foilTone} strokeWidth="2.5" />

            {/* Top Editorial Title Header */}
            <text
              x="270"
              y="88"
              textAnchor="middle"
              fill={foilTone}
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontSize="16"
              fontWeight="700"
              letterSpacing="3"
            >
              {eyebrow}
            </text>
            <text
              x="270"
              y="156"
              textAnchor="middle"
              fill={palette.textPrimary}
              fontFamily="Great Vibes, cursive"
              fontSize={headlineSize}
            >
              {headline}
            </text>
            <text
              x="270"
              y="224"
              textAnchor="middle"
              fill={palette.textPrimary}
              fontFamily={displayFont}
              fontSize={combinedSize}
              fontWeight="700"
              letterSpacing="2"
            >
              {combinedNames}
            </text>
            <line x1="120" y1="252" x2="420" y2="252" stroke={foilTone} strokeWidth="1.2" />

            {/* Bottom Date & Venue Ribbon */}
            <text
              x="270"
              y="852"
              textAnchor="middle"
              fill={palette.textPrimary}
              fontFamily="Cinzel, Georgia, serif"
              fontSize="20"
              fontWeight="700"
              letterSpacing="2.4"
            >
              {month} {dateNum}, {year} · {time}
            </text>
            <text
              x="270"
              y="886"
              textAnchor="middle"
              fill={palette.textSecondary}
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontSize="16"
              fontWeight="600"
              letterSpacing="1.2"
            >
              {venueName} · {address2}
            </text>
          </g>
        )}

        {/* LEGACY FRAMED DECORATIONS (Cameo, Medallion, Polaroid, Split) */}
        {frameComposition === 'cameo-arch' && (
          <g>
            <rect x="24" y="24" width="492" height="912" rx="16" fill="none" stroke={foilTone} strokeWidth="2.4" />
            <rect x="34" y="34" width="472" height="892" rx="12" fill="none" stroke={foilTone} strokeWidth="0.9" />
            <path
              d="M95,895 L95,670 Q95,560 270,540 Q445,560 445,670 L445,895 Z"
              fill="none"
              stroke={foilTone}
              strokeWidth="3.2"
            />
          </g>
        )}

        {frameComposition === 'medallion-circle' && (
          <g>
            <rect x="24" y="24" width="492" height="912" fill="none" stroke={foilTone} strokeWidth="2" />
            <rect x="34" y="34" width="472" height="892" fill="none" stroke={foilTone} strokeWidth="0.8" />
            <circle cx="270" cy="715" r="156" fill="none" stroke={foilTone} strokeWidth="3.2" />
            <circle cx="270" cy="715" r="164" fill="none" stroke={foilTone} strokeWidth="0.9" strokeDasharray="4 4" />
          </g>
        )}

        {frameComposition === 'polaroid-keepsake' && (
          <g>
            <rect x="24" y="24" width="492" height="912" fill="none" stroke={foilTone} strokeWidth="1.6" />
            <g transform="translate(270, 705) rotate(-2)">
              <rect x="-178" y="-172" width="356" height="356" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="22" />
              <rect x="-189" y="-183" width="378" height="378" rx="4" fill="none" stroke={foilTone} strokeWidth="1.4" />
              <text x="0" y="165" textAnchor="middle" fill={palette.textPrimary} fontFamily="Great Vibes, cursive" fontSize="26">
                {name1} &amp; {name2}
              </text>
            </g>
          </g>
        )}

        {frameComposition === 'split-duotone' && (
          <g>
            <line x1="0" y1="520" x2="540" y2="520" stroke={foilTone} strokeWidth="3.5" />
            <rect x="22" y="22" width="496" height="476" fill="none" stroke={foilTone} strokeWidth="1.3" />
          </g>
        )}

        {(frameComposition === 'calendar-editorial' || frameComposition === 'monogram-crest') && !isFullBleed && (
          <g>
            <rect x="26" y="26" width="488" height="908" rx="12" fill="none" stroke={foilTone} strokeWidth="2.4" />
            <rect x="36" y="36" width="468" height="888" rx="8" fill="none" stroke={foilTone} strokeWidth="0.9" />
          </g>
        )}

        {/* --- TYPOGRAPHY CONTENT ENGINE --- */}
        {(isCollage || isTripleCircle || isHalfSplit || isWreathWindow) && !styleOverrides?.typographyMode ? null : effectiveTypographyMode === 'couture-duo' ? (
          /* COUTURE DUO — Monumental Serif + Giant Sweeping Script spanning full y=140..660 arch canvas */
          <g
            transform={`translate(${zoneCenterX}, ${zone.centerY}) scale(${zone.scale}, ${zone.scale}) translate(-270, -400)`}
            filter={textDepthFilter}
          >
            {zone.showCrest && (
              <CrestOverlay crest={crest} x={270} y={176} gold={foilTone} accent={palette.textPrimary} name1={name1} name2={name2} />
            )}
            <text x="270" y="232" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" fontWeight="700" letterSpacing="4">
              {eyebrow}
            </text>
            <text
              x="270"
              y="308"
              textAnchor="middle"
              fill={palette.textPrimary}
              fontFamily={isVogueSerif ? 'Bodoni Moda, serif' : 'Playfair Display, Cormorant Garamond, serif'}
              fontSize={Math.max(46, Math.min(62, name1Size + 4))}
              fontWeight="700"
              letterSpacing="3"
            >
              {name1.toUpperCase()}
            </text>
            <FlourishDivider
              x={270}
              y={346}
              halfWidth={124}
              gapHalfWidth={46}
              showCenterDiamond={false}
              color={foilTone}
            />
            <text x="270" y="356" textAnchor="middle" fill={foilTone} fontFamily="Pinyon Script, Great Vibes, cursive" fontSize="42">
              {connectorSymbol === 'rings' ? 'weds' : 'and'}
            </text>
            <text
              x="270"
              y="436"
              textAnchor="middle"
              fill={palette.textPrimary}
              fontFamily="Pinyon Script, Alex Brush, Great Vibes, cursive"
              fontSize={name2.length > 9 ? 64 : name2.length > 7 ? 72 : 82}
            >
              {name2}
            </text>
            <text x="270" y="476" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="15.5" fontStyle="italic" fontWeight="600" letterSpacing="1.6">
              {subtitle}
            </text>
            <g transform="translate(0, 502)">
              <line x1="112" y1="0" x2="428" y2="0" stroke={foilTone} strokeWidth="1.2" />
              <line x1="112" y1="4" x2="428" y2="4" stroke={foilTone} strokeWidth="0.55" opacity="0.65" />
              <line x1="112" y1="54" x2="428" y2="54" stroke={foilTone} strokeWidth="0.55" opacity="0.65" />
              <line x1="112" y1="58" x2="428" y2="58" stroke={foilTone} strokeWidth="1.2" />
              <text x="270" y="37" textAnchor="middle" fill={palette.textPrimary} fontFamily="Bodoni Moda, Cinzel, serif" fontSize="21" fontWeight="600" letterSpacing="4">
                {dateNum} · {month.slice(0, 3)} · {year}
              </text>
            </g>
            <text x="270" y="586" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14" fontWeight="700" letterSpacing="2.8">
              {day} · {time}
            </text>
            <text x="270" y="618" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize={venueSize} fontWeight="700" letterSpacing="2">
              {venueName}
            </text>
            <text x="270" y="642" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14" fontWeight="600" letterSpacing="0.8">
              {address1}{address2 ? `, ${address2}` : ''}
            </text>
          </g>
        ) : effectiveTypographyMode === 'editorial-magazine' ? (
          /* EDITORIAL MAGAZINE — Vogue/Harper's Asymmetric Numeral + Hairline Rules (no pills!) */
          <g
            transform={`translate(${zoneCenterX}, ${zone.centerY}) scale(${zone.scale}, ${zone.scale}) translate(-270, -400)`}
            filter={textDepthFilter}
          >
            {/* Diamond Hairline Monogram Mark */}
            <g transform="translate(270, 174)">
              <polygon points="0,-24 38,0 0,24 -38,0" fill="none" stroke={foilTone} strokeWidth="1.15" />
              <line x1="-122" y1="0" x2="-48" y2="0" stroke={foilTone} strokeWidth="0.85" opacity="0.72" />
              <line x1="48" y1="0" x2="122" y2="0" stroke={foilTone} strokeWidth="0.85" opacity="0.72" />
              <text x="0" y="5.5" textAnchor="middle" fill={foilTone} fontFamily="Bodoni Moda, Cinzel, serif" fontSize="14" fontWeight="700" letterSpacing="2">
                {i1}·{i2}
              </text>
            </g>
            <text x="270" y="230" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" fontWeight="700" letterSpacing="4.2">
              {eyebrow}
            </text>
            <line x1="108" y1="250" x2="432" y2="250" stroke={foilTone} strokeWidth="1" opacity="0.8" />
            <text
              x="270"
              y="314"
              textAnchor="middle"
              fill={palette.textPrimary}
              fontFamily="Bodoni Moda, Playfair Display, serif"
              fontStyle="italic"
              fontSize={Math.max(40, Math.min(54, name1Size))}
              fontWeight="600"
              letterSpacing="1.6"
            >
              {name1}
            </text>
            <text x="270" y="346" textAnchor="middle" fill={foilTone} fontFamily="Pinyon Script, Great Vibes, cursive" fontSize="38">
              &amp;
            </text>
            <text
              x="270"
              y="398"
              textAnchor="middle"
              fill={palette.textPrimary}
              fontFamily="Bodoni Moda, Playfair Display, serif"
              fontStyle="italic"
              fontSize={Math.max(40, Math.min(54, name2Size))}
              fontWeight="600"
              letterSpacing="1.6"
            >
              {name2}
            </text>
            <text x="270" y="428" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14" fontWeight="600" letterSpacing="2.4">
              {subtitle}
            </text>
            <line x1="108" y1="448" x2="432" y2="448" stroke={foilTone} strokeWidth="1" opacity="0.8" />
            {/* Monumental Asymmetric Date Numeral */}
            <g transform="translate(0, 456)">
              <text x="228" y="96" textAnchor="end" fill={foilTone} fontFamily="Bodoni Moda, Playfair Display, serif" fontSize="106" fontWeight="600">
                {dateNum}
              </text>
              <line x1="250" y1="16" x2="250" y2="96" stroke={foilTone} strokeWidth="1.25" />
              <text x="270" y="38" textAnchor="start" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="22" fontWeight="700" letterSpacing="3">
                {month}
              </text>
              <text x="270" y="66" textAnchor="start" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="20" fontWeight="600" letterSpacing="2.4">
                {year}
              </text>
              <text x="270" y="92" textAnchor="start" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14.5" fontWeight="700" letterSpacing="2">
                {day.slice(0, 3)} · {time}
              </text>
            </g>
            <line x1="108" y1="572" x2="432" y2="572" stroke={foilTone} strokeWidth="1" opacity="0.8" />
            <text x="270" y="606" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize={venueSize + 1} fontWeight="700" letterSpacing="2.4">
              {venueName}
            </text>
            <text x="270" y="630" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14" fontWeight="600" letterSpacing="1">
              {address1}
            </text>
            <text x="270" y="650" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14" fontWeight="600" letterSpacing="1">
              {address2}
            </text>
          </g>
        ) : effectiveTypographyMode === 'royal-bismillah' ? (
          /* ROYAL BISMILLAH / MUQADDAS — Regal Mughal Medallion + Sweeping Names + Double-Ruled Event Cartouche */
          <g
            transform={`translate(${zoneCenterX}, ${zone.centerY}) scale(${zone.scale}, ${zone.scale}) translate(-270, -400)`}
            filter={textDepthFilter}
          >
            {/* Geometric Crown Medallion */}
            <g transform="translate(270, 174)">
              <polygon points="0,-28 28,0 0,28 -28,0" fill="none" stroke={foilTone} strokeWidth="1.5" />
              <polygon points="0,-20 20,0 0,20 -20,0" fill={foilTone} opacity="0.16" />
              {crest === 'ganesha' || crest === 'kalash' || crest === 'lotus' ? (
                <path d="M0,-12 C6,-5 7,2 0,12 C-7,2 -6,-5 0,-12 Z" fill={foilTone} />
              ) : (
                <path d="M3,-11 A11,11 0 1,0 11,6 A8,8 0 1,1 3,-11 Z" fill={foilTone} />
              )}
              <line x1="-112" y1="0" x2="-38" y2="0" stroke={foilTone} strokeWidth="1" opacity="0.78" />
              <line x1="38" y1="0" x2="112" y2="0" stroke={foilTone} strokeWidth="1" opacity="0.78" />
            </g>
            <text x="270" y="232" textAnchor="middle" fill={foilTone} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14" fontWeight="700" letterSpacing="3.4">
              {eyebrow}
            </text>
            <text x="270" y="260" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="15" fontStyle="italic" fontWeight="600" letterSpacing="1.2">
              {subtitle}
            </text>
            <text
              x="270"
              y="332"
              textAnchor="middle"
              fill={palette.textPrimary}
              fontFamily={isScriptName ? displayFont : 'Playfair Display, Cormorant Garamond, serif'}
              fontStyle={isScriptName ? 'normal' : 'italic'}
              fontSize={Math.max(46, Math.min(62, name1Size + 4))}
              fontWeight={isScriptName ? '400' : '700'}
            >
              {name1}
            </text>
            <FlourishDivider
              x={270}
              y={368}
              halfWidth={112}
              gapHalfWidth={34}
              showCenterDiamond={false}
              color={foilTone}
            />
            <text x="270" y="382" textAnchor="middle" fill={foilTone} fontFamily="Pinyon Script, Great Vibes, cursive" fontSize="42">
              &amp;
            </text>
            <text
              x="270"
              y="444"
              textAnchor="middle"
              fill={palette.textPrimary}
              fontFamily={isScriptName ? displayFont : 'Playfair Display, Cormorant Garamond, serif'}
              fontStyle={isScriptName ? 'normal' : 'italic'}
              fontSize={Math.max(46, Math.min(62, name2Size + 4))}
              fontWeight={isScriptName ? '400' : '700'}
            >
              {name2}
            </text>
            <FlourishDivider x={270} y={474} halfWidth={128} color={foilTone} />
            {/* Double-Ruled Royal Event Cartouche */}
            <rect x="108" y="498" width="324" height="114" rx="4" fill={palette.surfaceBg} opacity={palette.isDarkCard ? '0.18' : '0.45'} stroke={foilTone} strokeWidth="1.4" />
            <rect x="116" y="506" width="308" height="98" rx="2" fill="none" stroke={foilTone} strokeWidth="0.7" opacity="0.78" />
            <text x="270" y="538" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="19" fontWeight="700" letterSpacing="2.8">
              {month} {dateNum}, {year}
            </text>
            <text x="270" y="564" textAnchor="middle" fill={foilTone} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="15" fontWeight="700" letterSpacing="2.8">
              {day} · {time}
            </text>
            <text x="270" y="590" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize={venueSize - 1} fontWeight="700" letterSpacing="1.8">
              {venueName}
            </text>
            <text x="270" y="640" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" fontWeight="600" letterSpacing="0.8">
              {address1}{address2 ? ` · ${address2}` : ''}
            </text>
          </g>
        ) : effectiveTypographyMode === 'calendar-heart' ? (
          /* CALENDAR HEART — Full-Arch Romantic Save the Date with High-Contrast Foil Heart */
          <g
            transform={`translate(${zoneCenterX}, ${zone.centerY}) scale(${zone.scale}, ${zone.scale}) translate(-270, -400)`}
            filter={textDepthFilter}
          >
            <text x="270" y="182" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="48" fontWeight="700" letterSpacing="7">
              SAVE
            </text>
            <text x="270" y="216" textAnchor="middle" fill={foilTone} fontFamily="Pinyon Script, Great Vibes, cursive" fontSize="40">
              the
            </text>
            <text x="270" y="260" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="48" fontWeight="700" letterSpacing="7">
              DATE
            </text>
            <text x="270" y="316" textAnchor="middle" fill={palette.textPrimary} fontFamily="Pinyon Script, Great Vibes, cursive" fontSize={Math.max(46, combinedSize + 12)}>
              {name1} &amp; {name2}
            </text>
            <FlourishDivider x={270} y={338} halfWidth={122} color={foilTone} />
            <text x="270" y="372" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="19" fontWeight="700" letterSpacing="4">
              {month} {year}
            </text>
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((wd, idx) => (
              <text key={idx} x={138 + idx * 44} y="404" textAnchor="middle" fill={foilTone} fontFamily="Cinzel, Georgia, serif" fontSize="13" fontWeight="700">
                {wd}
              </text>
            ))}
            {Array.from({ length: 31 }).map((_, idx) => {
              const dayVal = idx + 1;
              const col = (idx + 2) % 7;
              const row = Math.floor((idx + 2) / 7);
              const cx = 138 + col * 44;
              const cy = 436 + row * 34;
              const isSelected = dayVal === parsedDayNum;
              return (
                <g key={dayVal}>
                  {isSelected && (
                    <HeartMarker x={cx} y={cy - 4} scale={1.12} fill={foilTone} stroke={palette.isDarkCard ? '#FFF6DF' : undefined} />
                  )}
                  <text
                    x={cx}
                    y={cy}
                    textAnchor="middle"
                    fill={isSelected ? heartNumeralColor : palette.textSecondary}
                    fontFamily="Cormorant Garamond, Georgia, serif"
                    fontSize={isSelected ? '15.5' : '15'}
                    fontWeight={isSelected ? '700' : '600'}
                  >
                    {dayVal}
                  </text>
                </g>
              );
            })}
            <line x1="118" y1="598" x2="422" y2="598" stroke={foilTone} strokeWidth="0.9" opacity="0.72" />
            <text x="270" y="626" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize={venueSize} fontWeight="700" letterSpacing="2">
              {venueName}
            </text>
            <text x="270" y="648" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" fontWeight="600" letterSpacing="1">
              {day} · {time} · {address2}
            </text>
          </g>
        ) : effectiveTypographyMode === 'monogram-watermark' ? (
          /* MONOGRAM WATERMARK — Monumental Crest Watermark + Regal Initials Seal */
          <g
            transform={`translate(${zoneCenterX}, ${zone.centerY}) scale(${zone.scale}, ${zone.scale}) translate(-270, -400)`}
            filter={textDepthFilter}
          >
            {/* Architectural Watermark Initials */}
            <text
              x="270"
              y="440"
              textAnchor="middle"
              fill={foilTone}
              opacity={palette.isDarkCard ? '0.13' : '0.11'}
              fontFamily="Bodoni Moda, Cinzel, serif"
              fontSize="204"
              fontWeight="700"
              letterSpacing="-8"
            >
              {i1}{i2}
            </text>
            {/* Sculpted Crown Monogram Seal */}
            <g transform="translate(270, 180)">
              <circle cx="0" cy="0" r="32" fill="none" stroke={foilTone} strokeWidth="1.5" />
              <circle cx="0" cy="0" r="26" fill="none" stroke={foilTone} strokeWidth="0.75" strokeDasharray="3.5 2.5" />
              <text x="0" y="6" textAnchor="middle" fill={foilTone} fontFamily="Cinzel, Georgia, serif" fontSize="17" fontWeight="700">
                {i1}&amp;{i2}
              </text>
            </g>
            <text x="270" y="244" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" fontWeight="700" letterSpacing="3.8">
              {eyebrow}
            </text>
            <text
              x="270"
              y="324"
              textAnchor="middle"
              fill={palette.textPrimary}
              fontFamily={displayFont}
              fontStyle={isItalicName ? 'italic' : 'normal'}
              fontSize={Math.max(46, Math.min(62, name1Size + 4))}
              fontWeight={isScriptName ? '400' : '700'}
              letterSpacing={isScriptName ? '0.5' : '3.2'}
            >
              {name1}
            </text>
            <FlourishDivider
              x={270}
              y={360}
              halfWidth={108}
              gapHalfWidth={38}
              showCenterDiamond={false}
              color={foilTone}
            />
            <text x="270" y="370" textAnchor="middle" fill={foilTone} fontFamily="Pinyon Script, Great Vibes, cursive" fontSize="40">
              and
            </text>
            <text
              x="270"
              y="438"
              textAnchor="middle"
              fill={palette.textPrimary}
              fontFamily={displayFont}
              fontStyle={isItalicName ? 'italic' : 'normal'}
              fontSize={Math.max(46, Math.min(62, name2Size + 4))}
              fontWeight={isScriptName ? '400' : '700'}
              letterSpacing={isScriptName ? '0.5' : '3.2'}
            >
              {name2}
            </text>
            <FlourishDivider x={270} y={474} halfWidth={128} color={foilTone} />
            <text x="270" y="514" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="20" fontWeight="700" letterSpacing="3">
              {month} {dateNum}, {year}
            </text>
            <text x="270" y="544" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="15" fontWeight="700" letterSpacing="2.4">
              {day} · {time}
            </text>
            <text x="270" y="592" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize={venueSize + 1} fontWeight="700" letterSpacing="2">
              {venueName}
            </text>
            <text x="270" y="618" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14" fontWeight="600" letterSpacing="0.8">
              {address1}{address2 ? `, ${address2}` : ''}
            </text>
            <text x="270" y="646" textAnchor="middle" fill={foilTone} fontFamily="Pinyon Script, Great Vibes, cursive" fontSize="26">
              {subtitle}
            </text>
          </g>
        ) : effectiveTypographyMode === 'calendar-grid' || (!styleOverrides?.typographyMode && frameComposition === 'calendar-editorial') ? (
          <g>
            <CrestOverlay
              crest={crest}
              x={270}
              y={102}
              gold={foilTone}
              accent={palette.textPrimary}
              name1={name1}
              name2={name2}
            />
            <text x="270" y="152" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14" fontWeight="700" letterSpacing="2.2">
              {eyebrow}
            </text>
            <text x="270" y="178" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14" fontWeight="600" letterSpacing="1.6">
              {subtitle}
            </text>
            <text x="270" y="242" textAnchor="middle" fill={palette.textPrimary} fontFamily={displayFont} fontStyle={isItalicName ? 'italic' : 'normal'} fontSize={name1Size} fontWeight="700" letterSpacing={isScriptName ? '0.5' : '2.2'}>
              {name1}
            </text>
            <text x="270" y="278" textAnchor="middle" fill={palette.accentGold} fontFamily="Great Vibes, cursive" fontSize="36">
              &amp;
            </text>
            <text x="270" y="330" textAnchor="middle" fill={palette.textPrimary} fontFamily={displayFont} fontStyle={isItalicName ? 'italic' : 'normal'} fontSize={name2Size} fontWeight="700" letterSpacing={isScriptName ? '0.5' : '2.2'}>
              {name2}
            </text>

            <line x1="88" y1="368" x2="452" y2="368" stroke={palette.accentGold} strokeWidth="1.4" />
            <text x="270" y="408" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="25" fontWeight="700" letterSpacing="4">
              {month} {year}
            </text>

            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((wd, idx) => (
              <text key={idx} x={114 + idx * 52} y="452" textAnchor="middle" fill={foilTone} fontFamily="Cinzel, Georgia, serif" fontSize="15" fontWeight="700">
                {wd}
              </text>
            ))}

            {Array.from({ length: 31 }).map((_, idx) => {
              const dayVal = idx + 1;
              const col = (idx + 2) % 7;
              const row = Math.floor((idx + 2) / 7);
              const cx = 114 + col * 52;
              const cy = 496 + row * 46;
              const isSelected = dayVal === parsedDayNum;
              return (
                <g key={dayVal}>
                  {isSelected && (
                    <circle cx={cx} cy={cy - 5} r="18" fill={foilTone} opacity="0.24" stroke={foilTone} strokeWidth="2.2" />
                  )}
                  <text
                    x={cx}
                    y={cy}
                    textAnchor="middle"
                    fill={isSelected ? palette.textPrimary : palette.textSecondary}
                    fontFamily="Cormorant Garamond, Georgia, serif"
                    fontSize={isSelected ? '20' : '16.5'}
                    fontWeight={isSelected ? '700' : '600'}
                  >
                    {dayVal}
                  </text>
                </g>
              );
            })}

            <line x1="88" y1="736" x2="452" y2="736" stroke={foilTone} strokeWidth="1.4" />
            <g transform="translate(270, 778)">
              <text x="0" y="0" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" fontWeight="700" letterSpacing="2">
                {day} · {time} · {venueLabel}
              </text>
              <text x="0" y="28" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize={venueSize + 2} fontWeight="700" letterSpacing="1.6">
                {venueName}
              </text>
              <text x="0" y="52" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14" fontWeight="600">
                {address1} · {address2}
              </text>
            </g>
          </g>
        ) : effectiveTypographyMode === 'monogram-emblem' || (!styleOverrides?.typographyMode && frameComposition === 'monogram-crest') ? (
          <g transform={`translate(${zoneCenterX}, 460) scale(${isFullBleed ? 0.88 : 1})`} filter={textDepthFilter}>
            <text x="0" y="-190" textAnchor="middle" fill={foilTone} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14" fontWeight="700" letterSpacing="3">
              {eyebrow}
            </text>
            <LogoEmblemArt
              variant={logoVariant}
              gold={foilTone}
              primary={palette.textPrimary}
              secondary={palette.textSecondary}
              i1={i1}
              i2={i2}
            />
            <text x="0" y="178" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="24" fontWeight="700" letterSpacing="3">
              {name1} &amp; {name2}
            </text>
            <text x="0" y="208" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="15" fontWeight="600" letterSpacing="2">
              {month} {dateNum}, {year} · {address2}
            </text>
            <text x="0" y="236" textAnchor="middle" fill={foilTone} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" fontWeight="700" letterSpacing="1.6">
              {venueName}
            </text>
          </g>
        ) : isChandelier ? (
          <g filter={textDepthFilter}>
            <text x="270" y="306" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="11.5" fontWeight="700" letterSpacing="1.8">
              {eyebrow}
            </text>
            <text x="270" y="324" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="11.5" fontWeight="600" letterSpacing="1.2">
              {subtitle}
            </text>
            <text x="270" y="356" textAnchor="middle" fill={palette.textPrimary} fontFamily={displayFont} fontStyle={isItalicName ? 'italic' : 'normal'} fontSize={name1Size} fontWeight="700" letterSpacing="2">
              {name1}
            </text>
            <text x="270" y="376" textAnchor="middle" fill={foilTone} fontFamily="Great Vibes, cursive" fontSize="24">
              &amp;
            </text>
            <text x="270" y="402" textAnchor="middle" fill={palette.textPrimary} fontFamily={displayFont} fontStyle={isItalicName ? 'italic' : 'normal'} fontSize={name2Size} fontWeight="700" letterSpacing="2">
              {name2}
            </text>
            <line x1="125" y1="414" x2="415" y2="414" stroke={foilTone} strokeWidth="1" opacity="0.75" />
            <text x="270" y="430" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="13" fontWeight="700" letterSpacing="1.4">
              {day} · {month} {dateNum}, {year} · {time}
            </text>
            <line x1="125" y1="438" x2="415" y2="438" stroke={foilTone} strokeWidth="1" opacity="0.75" />
            <text x="270" y="454" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="12.5" fontWeight="700" letterSpacing="1.3">
              {venueName}
            </text>
            <text x="270" y="468" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="11" fontWeight="600" letterSpacing="0.8">
              {address1}{address2 ? `, ${address2}` : ''}
            </text>
          </g>
        ) : effectiveTypographyMode === 'anniversary-25' ? (
          <g transform={`translate(${zoneCenterX}, ${zone.centerY}) scale(${zone.scale}, ${zone.scale}) translate(-270, -400)`} filter={textDepthFilter}>
            <text x="270" y="182" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14.5" fontWeight="700" letterSpacing="3.2">
              {eyebrow}
            </text>
            <text x="256" y="330" textAnchor="middle" fill={foilTone} fontFamily="Bodoni Moda, Cinzel, serif" fontSize="152" fontWeight="600" opacity="0.95">
              25
            </text>
            <text x="366" y="256" textAnchor="middle" fill={foilTone} fontFamily="Cinzel, Georgia, serif" fontSize="26" fontWeight="700" letterSpacing="2">
              TH
            </text>
            <text x="270" y="364" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cinzel, Georgia, serif" fontSize="15" fontWeight="700" letterSpacing="4.2">
              WEDDING ANNIVERSARY
            </text>
            <text x="270" y="438" textAnchor="middle" fill={palette.textPrimary} fontFamily="Pinyon Script, Great Vibes, cursive" fontSize={Math.max(52, combinedSize + 18)}>
              {name1} &amp; {name2}
            </text>
            <FlourishDivider x={270} y={468} halfWidth={128} color={foilTone} />
            <text x="270" y="512" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="20" fontWeight="700" letterSpacing="2.8">
              {month} {dateNum}, {year}
            </text>
            <text x="270" y="540" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="15" fontWeight="700" letterSpacing="2.2">
              {day} · {time}
            </text>
            <text x="270" y="590" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize={venueSize + 1} fontWeight="700" letterSpacing="1.8">
              {venueName}
            </text>
            <text x="270" y="618" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14.5" fontWeight="600">
              {address1}{address2 ? ` · ${address2}` : ''}
            </text>
          </g>
        ) : effectiveTypographyMode === 'save-date-bold' ? (
          <g transform={`translate(${zoneCenterX}, ${zone.centerY}) scale(${zone.scale}, ${zone.scale}) translate(-270, -400)`} filter={textDepthFilter}>
            {zone.showCrest && (
              <CrestOverlay crest={crest} x={270} y={178} gold={foilTone} accent={palette.textPrimary} name1={name1} name2={name2} />
            )}
            <text x="270" y="254" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="40" fontWeight="700" letterSpacing="5">
              SAVE THE DATE
            </text>
            <FlourishDivider x={270} y={278} halfWidth={128} color={foilTone} />
            <text x="270" y="358" textAnchor="middle" fill={palette.textPrimary} fontFamily="Pinyon Script, Great Vibes, cursive" fontSize={name1.length + name2.length > 14 ? 56 : 66}>
              {name1} &amp; {name2}
            </text>
            {/* Editorial Double Hairline Date Rule (zero pill clutter) */}
            <g transform="translate(0, 392)">
              <line x1="108" y1="0" x2="432" y2="0" stroke={foilTone} strokeWidth="1.4" />
              <line x1="108" y1="5" x2="432" y2="5" stroke={foilTone} strokeWidth="0.6" opacity="0.65" />
              <line x1="108" y1="63" x2="432" y2="63" stroke={foilTone} strokeWidth="0.6" opacity="0.65" />
              <line x1="108" y1="68" x2="432" y2="68" stroke={foilTone} strokeWidth="1.4" />
              <text x="270" y="43" textAnchor="middle" fill={palette.textPrimary} fontFamily="Bodoni Moda, Cinzel, serif" fontSize="28" fontWeight="700" letterSpacing="4">
                {dateNum} · {month.slice(0, 3)} · {year}
              </text>
            </g>
            <text x="270" y="502" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="16" fontWeight="700" letterSpacing="2.8">
              {day} · {time}
            </text>
            <text x="270" y="558" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize={venueSize + 2} fontWeight="700" letterSpacing="2">
              {venueName}
            </text>
            <text x="270" y="586" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14.5" fontWeight="600">
              {address1}
            </text>
            <text x="270" y="610" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14.5" fontWeight="600">
              {address2}
            </text>
            <text x="270" y="646" textAnchor="middle" fill={foilTone} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" fontStyle="italic" fontWeight="600" letterSpacing="1.6">
              {subtitle}
            </text>
          </g>
        ) : effectiveTypographyMode === 'headline-celebration' ? (
          <g transform={`translate(${zoneCenterX}, ${zone.centerY}) scale(${zone.scale}, ${zone.scale}) translate(-270, -400)`} filter={textDepthFilter}>
            <text x="270" y="182" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14" fontWeight="700" letterSpacing="3.2">
              {eyebrow}
            </text>
            <text x="270" y="266" textAnchor="middle" fill={foilTone} fontFamily="Pinyon Script, Great Vibes, cursive" fontSize={Math.max(58, headlineSize + 14)}>
              {headline}
            </text>
            <text x="270" y="304" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14.5" fontWeight="700" letterSpacing="2.2">
              {subtitle}
            </text>
            <FlourishDivider x={270} y={328} halfWidth={128} color={foilTone} />
            <text x="270" y="394" textAnchor="middle" fill={palette.textPrimary} fontFamily={displayFont} fontStyle={isItalicName ? 'italic' : 'normal'} fontSize={Math.max(38, combinedSize + 4)} fontWeight={isScriptName ? '400' : '700'} letterSpacing={isScriptName ? '0.6' : '2.4'}>
              {name1} &amp; {name2}
            </text>
            {/* Editorial Hairline Date Frame (zero pill box) */}
            <g transform="translate(0, 428)">
              <line x1="108" y1="0" x2="432" y2="0" stroke={foilTone} strokeWidth="1.3" />
              <line x1="108" y1="54" x2="432" y2="54" stroke={foilTone} strokeWidth="1.3" />
              <polygon points="108,0 113,-4 118,0 113,4" fill={foilTone} />
              <polygon points="422,0 427,-4 432,0 427,4" fill={foilTone} />
              <polygon points="108,54 113,50 118,54 113,58" fill={foilTone} />
              <polygon points="422,54 427,50 432,54 427,58" fill={foilTone} />
              <text x="270" y="34" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="17" fontWeight="700" letterSpacing="2.2">
                {day.slice(0, 3)} · {month.slice(0, 3)} {dateNum}, {year} · {time}
              </text>
            </g>
            <text x="270" y="546" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize={venueSize + 2} fontWeight="700" letterSpacing="2">
              {venueName}
            </text>
            <text x="270" y="576" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14.5" fontWeight="600">
              {address1}
            </text>
            <text x="270" y="600" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14.5" fontWeight="600">
              {address2}
            </text>
          </g>
        ) : effectiveTypographyMode === 'ceremony-timeline' ? (
          /* CEREMONY TIMELINE COMPOSITION — Full-Arch Icon Strip + Monumental Names */
          <g transform={`translate(${zoneCenterX}, ${zone.centerY}) scale(${zone.scale}, ${zone.scale}) translate(-270, -400)`} filter={textDepthFilter}>
            {zone.showCrest && (
              <CrestOverlay crest={crest} x={270} y={172} gold={foilTone} accent={palette.textPrimary} name1={name1} name2={name2} />
            )}
            <text x="270" y="222" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" fontWeight="700" letterSpacing="2.8">
              {eyebrow}
            </text>
            <text x="270" y="246" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14" fontWeight="600" letterSpacing="1.6">
              {subtitle}
            </text>
            <text
              x="270"
              y="314"
              textAnchor="middle"
              fill={palette.textPrimary}
              fontFamily={displayFont}
              fontStyle={isItalicName ? 'italic' : 'normal'}
              fontSize={Math.max(42, name1Size)}
              fontWeight={isScriptName ? '400' : '700'}
              letterSpacing={isScriptName ? '0.5' : '2.2'}
            >
              {name1}
            </text>
            <text x="270" y="352" textAnchor="middle" fill={foilTone} fontFamily="Pinyon Script, Great Vibes, cursive" fontSize="38">
              &amp;
            </text>
            <text
              x="270"
              y="406"
              textAnchor="middle"
              fill={palette.textPrimary}
              fontFamily={displayFont}
              fontStyle={isItalicName ? 'italic' : 'normal'}
              fontSize={Math.max(42, name2Size)}
              fontWeight={isScriptName ? '400' : '700'}
              letterSpacing={isScriptName ? '0.5' : '2.2'}
            >
              {name2}
            </text>

            {/* Hairline Date Band */}
            <line x1="120" y1="430" x2="420" y2="430" stroke={foilTone} strokeWidth="1.2" opacity="0.88" />
            <text x="270" y="458" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="17" fontWeight="700" letterSpacing="2.6">
              {day.slice(0, 3)} · {month.slice(0, 3)} {dateNum}, {year}
            </text>
            <line x1="120" y1="472" x2="420" y2="472" stroke={foilTone} strokeWidth="1.2" opacity="0.88" />

            {/* 3-Icon Event Timeline Strip */}
            <g transform="translate(0, 502)">
              <line x1="160" y1="14" x2="380" y2="14" stroke={foilTone} strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
              {timelineEvents.map((ev, idx) => {
                const ex = 160 + idx * 110;
                return (
                  <g key={ev.title} transform={`translate(${ex}, 14)`}>
                    <circle cx="0" cy="0" r="18" fill={palette.surfaceBg} stroke={foilTone} strokeWidth="1.5" />
                    {ev.icon === 'crescent' ? (
                      <path d="M2.5,-7.5 A7.5,7.5 0 1,0 7.5,3.5 A5.5,5.5 0 1,1 2.5,-7.5 Z" fill={palette.accentGold} />
                    ) : ev.icon === 'rings' ? (
                      <g>
                        <circle cx="-4" cy="1" r="5.5" fill="none" stroke={palette.accentGold} strokeWidth="1.5" />
                        <circle cx="4" cy="1" r="5.5" fill="none" stroke={palette.accentGold} strokeWidth="1.5" />
                      </g>
                    ) : ev.icon === 'dinner' ? (
                      <g>
                        <path d="M-8.5,3.5 Q0,-7.5 8.5,3.5 Z" fill={palette.accentGold} />
                        <line x1="-9.5" y1="6" x2="9.5" y2="6" stroke={palette.accentGold} strokeWidth="1.5" />
                      </g>
                    ) : (
                      <g>
                        <polygon points="0,-7.5 6,2 0,7.5 -6,2" fill={palette.accentGold} />
                        <line x1="0" y1="-10" x2="0" y2="-7.5" stroke={palette.accentGold} strokeWidth="1.4" />
                      </g>
                    )}
                    <text x="0" y="34" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="11.5" fontWeight="700" letterSpacing="1.2">
                      {ev.title}
                    </text>
                    <text x="0" y="50" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="11.5" fontWeight="600">
                      {ev.sub}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* Venue Footer */}
            <text x="270" y="612" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize={venueSize} fontWeight="700" letterSpacing="1.8">
              {venueName}
            </text>
            <text x="270" y="638" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" fontWeight="600">
              {address1}{address2 ? `, ${address2}` : ''}
            </text>
          </g>
        ) : (
          /* ARCH-CLASSIC COMPOSITION — Deepali & Gaurav Royal Hierarchy spanning full 520px arch canvas */
          <g transform={`translate(${zoneCenterX}, ${zone.centerY}) scale(${zone.scale}, ${zone.scale}) translate(-270, -400)`} filter={textDepthFilter}>
            {zone.showCrest && (
              <CrestOverlay crest={crest} x={270} y={172} gold={foilTone} accent={palette.textPrimary} name1={name1} name2={name2} />
            )}

            <text x="270" y="224" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14.5" fontWeight="700" letterSpacing="2.6">
              {eyebrow}
            </text>
            <text x="270" y="248" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="14.5" fontWeight="600" letterSpacing="1.8">
              {subtitle}
            </text>

            <text
              x="270"
              y="322"
              textAnchor="middle"
              fill={palette.textPrimary}
              fontFamily={displayFont}
              fontStyle={isItalicName ? 'italic' : 'normal'}
              fontSize={Math.max(44, name1Size)}
              fontWeight={isScriptName ? '400' : '700'}
              letterSpacing={isScriptName ? '0.5' : name1.length > 9 ? '1.6' : '2.8'}
            >
              {name1}
            </text>

            {connectorSymbol === 'rings' ? (
              <g transform="translate(270, 356)">
                <circle cx="-11" cy="2" r="13" stroke={foilTone} strokeWidth="2.8" fill="none" />
                <circle cx="11" cy="2" r="13" stroke={foilTone} strokeWidth="2.8" fill="none" />
                <polygon points="-12.5,-15 -7,-10 -12.5,-5 -18,-10" fill="#FFFFFF" stroke={foilTone} strokeWidth="1" />
              </g>
            ) : connectorSymbol === 'heart' ? (
              <path
                d="M270,368 C270,368 254,356 254,348 C254,342 259,338.5 263.5,338.5 C267,338.5 270,341.5 270,344 C270,341.5 273,338.5 276.5,338.5 C281,338.5 286,342 286,348 C286,356 270,368 270,368 Z"
                fill={foilTone}
              />
            ) : (
              <text x="270" y="366" textAnchor="middle" fill={foilTone} fontFamily="Pinyon Script, Great Vibes, cursive" fontSize="42">
                &amp;
              </text>
            )}

            <text
              x="270"
              y="426"
              textAnchor="middle"
              fill={palette.textPrimary}
              fontFamily={displayFont}
              fontStyle={isItalicName ? 'italic' : 'normal'}
              fontSize={Math.max(44, name2Size)}
              fontWeight={isScriptName ? '400' : '700'}
              letterSpacing={isScriptName ? '0.5' : name2.length > 9 ? '1.6' : '2.8'}
            >
              {name2}
            </text>

            <g transform="translate(0, 456)">
              <line x1="118" y1="0" x2="422" y2="0" stroke={foilTone} strokeWidth="1.25" opacity="0.9" />
              <line x1="118" y1="64" x2="422" y2="64" stroke={foilTone} strokeWidth="1.25" opacity="0.9" />
              <circle cx="270" cy="0" r="3" fill={foilTone} />
              <circle cx="270" cy="64" r="3" fill={foilTone} />
              <line x1="224" y1="10" x2="224" y2="54" stroke={foilTone} strokeWidth="1.1" opacity="0.88" />
              <line x1="316" y1="10" x2="316" y2="54" stroke={foilTone} strokeWidth="1.1" opacity="0.88" />

              <text x="171" y="29" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="15.5" fontWeight="700" letterSpacing="1.4">
                {month}
              </text>
              <text x="171" y="49" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" fontWeight="700" letterSpacing="1.2">
                {day}
              </text>
              <text x="270" y="44" textAnchor="middle" fill={palette.textPrimary} fontFamily="Bodoni Moda, Cinzel, serif" fontSize="38" fontWeight="700">
                {dateNum}
              </text>
              <text x="369" y="29" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize="15.5" fontWeight="700" letterSpacing="1.4">
                {year}
              </text>
              <text x="369" y="49" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" fontWeight="700" letterSpacing="1.2">
                {time}
              </text>
            </g>

            <g transform="translate(270, 550)">
              <text x="0" y="0" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" fontWeight="700" letterSpacing="2.8">
                {venueLabel}
              </text>
              <text x="0" y="26" textAnchor="middle" fill={palette.textPrimary} fontFamily="Cinzel, Georgia, serif" fontSize={venueSize + 1} fontWeight="700" letterSpacing={venueName.length > 20 ? '1.1' : '1.8'}>
                {venueName}
              </text>
              <text x="0" y="48" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" fontWeight="600" letterSpacing="0.8">
                {address1}
              </text>
              <text x="0" y="68" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13.5" fontWeight="600" letterSpacing="0.8">
                {address2}
              </text>
              {address3 && (
                <text x="0" y="88" textAnchor="middle" fill={palette.textSecondary} fontFamily="Cormorant Garamond, Georgia, serif" fontSize="13" fontWeight="600" letterSpacing="0.8">
                  {address3}
                </text>
              )}
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};
