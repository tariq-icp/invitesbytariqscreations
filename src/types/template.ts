export const CATEGORIES = [
  'All',
  '3D Wedding',
  'Anniversary',
  'Catholic Wedding',
  'Engagement',
  'Haldi',
  'Mehendi',
  'Nikah Ceremony',
  'Pre-wedding',
  'Reception',
  'Sangeet',
  'Save the Date',
  'Wedding Logos',
] as const;

export type Category = (typeof CATEGORIES)[number];
export type TemplateCategory = Exclude<Category, 'All'>;

export const CULTURES = ['All', 'Pakistani', 'Indian', 'English'] as const;
export type CultureFilter = (typeof CULTURES)[number];
export type TemplateCulture = Exclude<CultureFilter, 'All'>;

export const ART_TRADITIONS = [
  'All Styles',
  'Truck Art',
  'Ajrak',
  'Qaleen',
  'Mughal & Palace',
  'Botanical & Manor',
  'Art Deco & Ballroom',
] as const;
export type ArtTraditionFilter = (typeof ART_TRADITIONS)[number];
export type ArtTradition = Exclude<ArtTraditionFilter, 'All Styles'>;

export type FrameComposition =
  | 'full-bleed'
  | 'pure-vector'
  | 'collage-triptych'
  | 'triple-circle-ribbon'
  | 'half-split-bleed'
  | 'wreath-ring-window'
  | 'wax-belly-band'
  | 'cameo-arch'
  | 'medallion-circle'
  | 'polaroid-keepsake'
  | 'split-duotone'
  | 'calendar-editorial'
  | 'monogram-crest';

export type LayoutVariant =
  | 'lotus-arch'
  | 'truck-arch'
  | 'ajrak-rect'
  | 'qaleen-cartouche'
  | 'walima-arch'
  | 'nikah-lanterns'
  | 'mandala-center'
  | 'chandelier-ballroom'
  | 'haldi-courtyard'
  | 'botanical-deckle'
  | 'english-manor'
  | 'black-tie-deco'
  | 'silver-wreath'
  | 'emerald-peacock'
  | 'sculpted-3d'
  | 'emerald-brass-nikah'
  | 'pressed-floral'
  | 'noir-velvet-gold'
  | 'crimson-velvet-nikah'
  | 'lilac-3d-arch'
  | 'rainbow-papercut'
  | 'teal-peacock-night'
  | 'blush-pearl-drape'
  | 'sculpted-wavy-oval'
  | 'maroon-gold-foil'
  | 'navy-magnolia-gold'
  | 'udaipur-sunset-palace'
  | 'sage-eucalyptus-wash'
  | 'amber-bell-mandap'
  | 'terracotta-autumn-wash'
  | 'obsidian-peacock-foil'
  | 'floating-lantern-nikah'
  | 'rose-gold-marble'
  | 'royal-truck-art-pop'
  | 'kashmiri-jamawar'
  | 'venetian-mirror-garden'
  | 'multani-blue-pottery'
  | 'sheesh-mahal-mirrorwork'
  | 'pichwai-lotus-cranes'
  | 'charcoal-liquid-gold'
  | 'wine-velvet-candlelit'
  | 'herbarium-pressed-ivory'
  | 'framed-editorial'
  | 'logo-emblem';

export type CardTypographyMode =
  | 'arch-classic'
  | 'headline-celebration'
  | 'anniversary-25'
  | 'save-date-bold'
  | 'calendar-grid'
  | 'monogram-emblem'
  | 'ceremony-timeline'
  | 'couture-duo'
  | 'editorial-magazine'
  | 'royal-bismillah'
  | 'calendar-heart'
  | 'monogram-watermark';

export type FoilTone =
  | 'auto'
  | 'gold'
  | 'rose-gold'
  | 'silver'
  | 'champagne'
  | 'ink';

export type VectorArtworkStyle =
  | 'none'
  | 'truck-art-rich'
  | 'ajrak-kakar'
  | 'qaleen-mehrab'
  | 'botanical-corner'
  | 'deco-curtain'
  | 'emerald-pocket-gate'
  | 'mirror-tilted-suite';

export type LogoVariant =
  | 'wreath'
  | 'octagon-deco'
  | 'mughal-seal'
  | 'islamic-star'
  | 'heraldic-shield'
  | 'minimal-monogram';

export type FontStyle =
  | 'cinzel'
  | 'cormorant-italic'
  | 'script-display'
  | 'pinyon-script'
  | 'bodoni-vogue'
  | 'playfair-royal';

export type CrestType =
  | 'ganesha'
  | 'rings'
  | 'crescent'
  | 'cross'
  | 'lotus'
  | 'kalash'
  | 'dhol'
  | 'monogram'
  | 'hearth-25'
  | 'none';

export type FieldRole =
  | 'eyebrow'
  | 'subtitle'
  | 'name1'
  | 'name2'
  | 'month'
  | 'day'
  | 'dateNum'
  | 'year'
  | 'time'
  | 'venueLabel'
  | 'venueName'
  | 'address1'
  | 'address2'
  | 'address3';

export interface TemplateField {
  id: string;
  role: FieldRole;
  label: string;
  value: string;
  placeholder: string;
}

export interface TemplatePalette {
  surfaceBg: string;
  surfaceSecondary: string;
  borderPrimary: string;
  borderSecondary: string;
  textPrimary: string;
  textSecondary: string;
  accentGold: string;
  isDarkCard: boolean;
}

export interface InvitationTemplate {
  id: string;
  title: string;
  category: TemplateCategory;
  culture: TemplateCulture;
  artTradition: ArtTradition;
  frameComposition: FrameComposition;
  typographyMode: CardTypographyMode;
  vectorArtworkStyle: VectorArtworkStyle;
  logoVariant?: LogoVariant;
  headlineText?: string;
  secondaryArtworks?: [string, string];
  fontStyle: FontStyle;
  promptKeywords: string[];
  artworkSrc: string;
  layoutVariant: LayoutVariant;
  crest: CrestType;
  palette: TemplatePalette;
  connectorSymbol: 'rings' | 'ampersand' | 'heart' | 'crescent' | 'none';
  fields: TemplateField[];
}

export interface StyleOverrides {
  typographyMode?: CardTypographyMode;
  fontStyle?: FontStyle;
  foilTone?: FoilTone;
}

export interface TemplateDraft {
  templateId: string;
  values: Record<string, string>;
  customPhotoDataUrl?: string | null;
  styleOverrides?: StyleOverrides;
  updatedAt: number;
}

export interface SavedDesign {
  id: string;
  templateId: string;
  templateTitle: string;
  category: TemplateCategory;
  values: Record<string, string>;
  customPhotoDataUrl?: string | null;
  styleOverrides?: StyleOverrides;
  createdAt: number;
  updatedAt: number;
}

export interface UserPreferences {
  theme: 'dark' | 'light';
  activeCategory: Category;
  activeCulture: CultureFilter;
  activeTradition: ArtTraditionFilter;
}
