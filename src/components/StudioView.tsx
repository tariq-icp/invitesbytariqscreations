import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Download,
  FilePenLine,
  Heart,
  ImagePlus,
  RotateCcw,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import {
  CardTypographyMode,
  FoilTone,
  FontStyle,
  InvitationTemplate,
  SavedDesign,
  StyleOverrides,
} from '../types/template';
import { InvitationCardArt } from './InvitationCardArt';
import { exportInvitationToPng } from '../utils/exportPng';

interface StudioViewProps {
  template: InvitationTemplate;
  initialValues?: Record<string, string>;
  initialPhotoDataUrl?: string | null;
  initialStyleOverrides?: StyleOverrides;
  editingDesignId?: string | null;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onBack: () => void;
  onAutoSaveDraft: (
    values: Record<string, string>,
    photoDataUrl: string | null,
    styleOverrides?: StyleOverrides
  ) => void;
  onSaveGeneratedDesign: (
    values: Record<string, string>,
    photoDataUrl: string | null,
    existingDesignId?: string | null,
    styleOverrides?: StyleOverrides
  ) => SavedDesign;
  onResetDraft: () => void;
}

const LAYOUT_OPTIONS: { value: CardTypographyMode | 'default'; label: string }[] = [
  { value: 'default', label: 'Original' },
  { value: 'couture-duo', label: 'Couture Duo' },
  { value: 'editorial-magazine', label: 'Magazine' },
  { value: 'royal-bismillah', label: 'Royal Arch' },
  { value: 'calendar-heart', label: 'Heart Date' },
  { value: 'monogram-watermark', label: 'Watermark' },
  { value: 'ceremony-timeline', label: 'Timeline' },
  { value: 'anniversary-25', label: '25th Jubilee' },
  { value: 'save-date-bold', label: 'Save Date' },
];

const FONT_OPTIONS: { value: FontStyle | 'default'; label: string }[] = [
  { value: 'default', label: 'Original' },
  { value: 'pinyon-script', label: 'Pinyon' },
  { value: 'bodoni-vogue', label: 'Bodoni' },
  { value: 'playfair-royal', label: 'Playfair' },
  { value: 'cinzel', label: 'Cinzel' },
  { value: 'cormorant-italic', label: 'Cormorant' },
  { value: 'script-display', label: 'Great Vibes' },
];

const FOIL_OPTIONS: { value: FoilTone; label: string; swatch: string }[] = [
  { value: 'auto', label: 'Auto', swatch: 'bg-gradient-to-br from-[#D6A44A] via-[#F5DE93] to-[#946822]' },
  { value: 'gold', label: '24K Gold', swatch: 'bg-gradient-to-br from-[#C99944] via-[#FFF0B2] to-[#B88635]' },
  { value: 'rose-gold', label: 'Rose', swatch: 'bg-gradient-to-br from-[#C98A7F] via-[#F7D8CE] to-[#8C4F4A]' },
  { value: 'silver', label: 'Silver', swatch: 'bg-gradient-to-br from-[#9DA7B4] via-[#F8FAFC] to-[#636E7C]' },
  { value: 'champagne', label: 'Champagne', swatch: 'bg-gradient-to-br from-[#C4A67D] via-[#F3E6CE] to-[#7C6345]' },
  { value: 'ink', label: 'Ink', swatch: 'bg-slate-800 dark:bg-slate-200' },
];

const ROLE_HINTS: Record<string, string> = {
  eyebrow: 'Header',
  subtitle: 'Occasion',
  name1: 'Name 1',
  name2: 'Name 2',
  month: 'Month',
  day: 'Day',
  dateNum: 'Date',
  year: 'Year',
  time: 'Time',
  venueLabel: 'Venue Heading',
  venueName: 'Venue Name',
  address1: 'Address Line 1',
  address2: 'Address Line 2',
  address3: 'Address Line 3',
};

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read selected file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const maxDim = 720;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export const StudioView: React.FC<StudioViewProps> = ({
  template,
  initialValues,
  initialPhotoDataUrl = null,
  initialStyleOverrides,
  editingDesignId = null,
  isFavorite,
  onToggleFavorite,
  onBack,
  onAutoSaveDraft,
  onSaveGeneratedDesign,
  onResetDraft,
}) => {
  const defaultValues = useMemo(() => {
    const map: Record<string, string> = {};
    for (const f of template.fields) {
      map[f.role] = f.value;
    }
    return map;
  }, [template]);

  const [values, setValues] = useState<Record<string, string>>(
    () => ({ ...defaultValues, ...(initialValues || {}) })
  );
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(initialPhotoDataUrl);
  const [styleOverrides, setStyleOverrides] = useState<StyleOverrides>(
    () => ({ ...(initialStyleOverrides || {}) })
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [lastSavedNotice, setLastSavedNotice] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setValues({ ...defaultValues, ...(initialValues || {}) });
    setPhotoDataUrl(initialPhotoDataUrl ?? null);
    setStyleOverrides({ ...(initialStyleOverrides || {}) });
    setLastSavedNotice(null);
  }, [template.id, defaultValues, initialValues, initialPhotoDataUrl, initialStyleOverrides]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      onAutoSaveDraft(values, photoDataUrl, styleOverrides);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [values, photoDataUrl, styleOverrides, onAutoSaveDraft]);

  const emptyCount = useMemo(
    () => template.fields.filter((f) => !(values[f.role] ?? '').trim()).length,
    [template.fields, values]
  );

  const handleFieldChange = (role: string, nextVal: string) => {
    setValues((prev) => ({ ...prev, [role]: nextVal }));
    setLastSavedNotice(null);
  };

  const handleClearField = (role: string) => {
    setValues((prev) => ({ ...prev, [role]: '' }));
    setLastSavedNotice(null);
  };

  const handleResetAll = () => {
    setValues({ ...defaultValues });
    setPhotoDataUrl(null);
    setStyleOverrides({});
    setLastSavedNotice(null);
    setPhotoError(null);
    onResetDraft();
  };

  const handleLayoutChange = (next: CardTypographyMode | 'default') => {
    setStyleOverrides((prev) => ({
      ...prev,
      typographyMode: next === 'default' ? undefined : next,
    }));
    setLastSavedNotice(null);
  };

  const handleFontChange = (next: FontStyle | 'default') => {
    setStyleOverrides((prev) => ({
      ...prev,
      fontStyle: next === 'default' ? undefined : next,
    }));
    setLastSavedNotice(null);
  };

  const handleFoilChange = (next: FoilTone) => {
    setStyleOverrides((prev) => ({
      ...prev,
      foilTone: next === 'auto' ? undefined : next,
    }));
    setLastSavedNotice(null);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError(null);
    try {
      const compressed = await compressImageToDataUrl(file);
      setPhotoDataUrl(compressed);
      setLastSavedNotice(null);
    } catch {
      setPhotoError('Please choose a valid PNG, JPG, or WebP image.');
    } finally {
      e.target.value = '';
    }
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    window.setTimeout(() => {
      onSaveGeneratedDesign(values, photoDataUrl, editingDesignId, styleOverrides);
      setIsGenerating(false);
      setLastSavedNotice('Generated & saved locally to My Designs');
    }, 260);
  };

  const handleDownloadPng = async () => {
    if (!svgRef.current) return;
    setIsDownloading(true);
    try {
      const n1 = (values.name1 || 'invitation').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const n2 = (values.name2 || 'card').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      await exportInvitationToPng({
        artworkSrc: template.artworkSrc,
        secondaryArtworks: template.secondaryArtworks,
        frameComposition: template.frameComposition,
        palette: template.palette,
        customPhotoDataUrl: photoDataUrl,
        overlaySvg: svgRef.current,
        filename: `${n1}-${n2}-${template.category.toLowerCase()}.png`,
      });
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-6 pb-10">
      {/* Top Studio Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Templates</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {template.category} · {template.title}
          </span>
          <button
            type="button"
            onClick={onToggleFavorite}
            aria-label={isFavorite ? 'Remove favorite' : 'Bookmark template'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              isFavorite
                ? 'bg-rose-500/10 border-rose-500/40 text-rose-400'
                : 'bg-white dark:bg-[#131624] border-slate-200 dark:border-[#23273C] text-slate-600 dark:text-slate-300 hover:border-slate-300'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
            <span>{isFavorite ? 'Saved' : 'Favorite'}</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={isDownloading}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 dark:bg-[#191C2B] text-white border border-slate-700 dark:border-[#2C314B] hover:bg-slate-800 dark:hover:bg-[#23273C] transition-colors cursor-pointer disabled:opacity-60"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isDownloading ? 'Exporting...' : 'Download PNG'}</span>
          </button>
        </div>
      </div>

      {/* Main Split Studio Matching Screenshot 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(320px,450px)_1fr] gap-8 items-start">
        {/* Left: Live Rendered Invitation Artwork */}
        <div className="mx-auto w-full max-w-[450px]">
          <div className="card-foil-shimmer relative aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-[#202438] bg-[#121420]">
            <InvitationCardArt
              template={template}
              values={values}
              customPhotoDataUrl={photoDataUrl}
              styleOverrides={styleOverrides}
              svgRef={svgRef}
            />
            {isGenerating && (
              <div className="absolute inset-0 bg-[#0B0C14]/55 backdrop-blur-[2px] flex items-center justify-center">
                <div className="px-4 py-2 rounded-lg bg-[#141726] border border-[#7C5CFC]/50 text-xs font-semibold text-white">
                  Rendering final card...
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Customize Inputs Panel Matching Screenshot 1 */}
        <div className="rounded-2xl bg-white dark:bg-[#0E1019] border border-slate-200 dark:border-[#1D2031] p-6 shadow-xl">
          {/* Panel Header */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2.5">
              <FilePenLine className="w-5 h-5 text-[#7C5CFC]" />
              <h1 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                Customize Inputs
              </h1>
            </div>

            {emptyCount === 0 ? (
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                All set
              </span>
            ) : (
              <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
                {emptyCount} empty
              </span>
            )}
          </div>

          {/* Art Direction Live Controls: Layout, Font, Metallic Foil */}
          <div className="mb-5 pb-4 border-b border-slate-200 dark:border-[#1D2031] space-y-3">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Layout Style
                </span>
                <span className="text-[11px] text-slate-400 dark:text-slate-500">
                  Live preview
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {LAYOUT_OPTIONS.map((opt) => {
                  const current = styleOverrides.typographyMode ?? 'default';
                  const active = current === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleLayoutChange(opt.value)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#7C5CFC] text-white shadow-sm'
                          : 'bg-slate-100 dark:bg-[#191C28] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-[#272B3D] hover:border-[#7C5CFC]/50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Typography
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {FONT_OPTIONS.map((opt) => {
                    const current = styleOverrides.fontStyle ?? 'default';
                    const active = current === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleFontChange(opt.value)}
                        className={`px-2 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-[#08090F]'
                            : 'bg-slate-100 dark:bg-[#191C28] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-[#272B3D] hover:border-[#7C5CFC]/50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Foil Finish
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {FOIL_OPTIONS.map((opt) => {
                    const current = styleOverrides.foilTone ?? 'auto';
                    const active = current === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleFoilChange(opt.value)}
                        className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-[#08090F]'
                            : 'bg-slate-100 dark:bg-[#191C28] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-[#272B3D] hover:border-[#7C5CFC]/50'
                        }`}
                      >
                        <span className={`w-2.5 h-2.5 rounded-full shrink-0 border border-black/15 ${opt.swatch}`} />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Scrollable Input Rows */}
          <div className="max-h-[460px] overflow-y-auto studio-scroll pr-2 space-y-4">
            {template.fields.map((field) => {
              const currentVal = values[field.role] ?? '';
              const hint = ROLE_HINTS[field.role] ?? '';
              return (
                <div key={field.id}>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor={`field-${field.id}`}
                      className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {field.label}
                    </label>
                    {hint && (
                      <span className="text-[11px] text-slate-400 dark:text-slate-500">
                        {hint}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2.5">
                    <input
                      id={`field-${field.id}`}
                      type="text"
                      value={currentVal}
                      onChange={(e) => handleFieldChange(field.role, e.target.value)}
                      placeholder={field.placeholder}
                      className="flex-1 min-w-0 rounded-xl bg-slate-100 dark:bg-[#191C28] border border-slate-200 dark:border-[#272B3D] px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#7C5CFC] focus:outline-none transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => handleClearField(field.role)}
                      aria-label={`Clear ${hint || field.label}`}
                      className="w-9 h-9 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-500 dark:text-rose-400 hover:bg-rose-500/20 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}

            {/* Local Couple Photo Uploader */}
            <div className="pt-2 border-t border-slate-200 dark:border-[#1D2031]">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Couple Portrait
                </span>
                <span className="text-[11px] text-slate-400 dark:text-slate-500">
                  Stored locally in browser
                </span>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-100 dark:bg-[#191C28] border border-dashed border-slate-300 dark:border-[#30354D] hover:border-[#7C5CFC] px-4 py-3 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  <ImagePlus className="w-4 h-4 text-[#7C5CFC]" />
                  <span>
                    {photoDataUrl ? 'Replace Local Photo' : 'Upload Couple Photo (Offline)'}
                  </span>
                </button>
                {photoDataUrl && (
                  <button
                    type="button"
                    onClick={() => setPhotoDataUrl(null)}
                    aria-label="Remove uploaded photo"
                    className="w-9 h-9 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-500 dark:text-rose-400 hover:bg-rose-500/20 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              {photoError && (
                <p className="mt-1.5 text-xs text-rose-500">{photoError}</p>
              )}
            </div>
          </div>

          {/* Primary Generate & Reset Actions */}
          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-[#1D2031] flex items-center gap-3">
            <button
              type="button"
              onClick={handleGenerate}
              disabled={isGenerating}
              className="flex-1 py-3.5 px-6 rounded-xl bg-[#7C5CFC] hover:bg-[#6A48F5] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-[#7C5CFC]/25 transition-all cursor-pointer disabled:opacity-70"
            >
              <Zap className="w-4 h-4 fill-current" />
              <span>{isGenerating ? 'Generating...' : 'Generate (Instant Local)'}</span>
            </button>

            <button
              type="button"
              onClick={handleResetAll}
              title="Reset fields to template defaults"
              aria-label="Reset fields to template defaults"
              className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-[#191C28] border border-slate-200 dark:border-[#272B3D] hover:border-slate-300 dark:hover:border-[#3A405C] text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Saved & Export Confirmation */}
          {lastSavedNotice && (
            <div className="mt-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <Check className="w-4 h-4 shrink-0" />
                <span>{lastSavedNotice}</span>
              </div>
              <button
                type="button"
                onClick={handleDownloadPng}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C5CFC] hover:underline cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PNG</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
