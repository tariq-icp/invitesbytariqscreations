import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Download,
  FileDown,
  FileUp,
  Layers,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORIES, Category, InvitationTemplate, SavedDesign } from '../types/template';
import { InvitationCardArt } from './InvitationCardArt';
import { exportInvitationToPng } from '../utils/exportPng';

interface CategoriesPageProps {
  templates: InvitationTemplate[];
  onPickCategory: (cat: Category) => void;
}

export const CategoriesPage: React.FC<CategoriesPageProps> = ({
  templates,
  onPickCategory,
}) => {
  const categoryList = CATEGORIES.filter((c) => c !== 'All');

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">
          Browse Categories
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Select an invitation category to filter templates and customize offline.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categoryList.map((cat) => {
          const matching = templates.filter((t) => t.category === cat);
          const preview = matching[0];
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onPickCategory(cat)}
              className="group flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-[#0E1019] border border-slate-200 dark:border-[#1E2235] hover:border-[#7C5CFC] text-left transition-all cursor-pointer"
            >
              <div className="w-16 aspect-[9/16] rounded-lg overflow-hidden shrink-0 bg-[#141724] border border-slate-200 dark:border-[#24283D]">
                {preview && <InvitationCardArt template={preview} />}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-[#7C5CFC] transition-colors truncate">
                  {cat}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                  {matching.length} {matching.length === 1 ? 'template' : 'templates'}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#7C5CFC] group-hover:translate-x-0.5 transition-all shrink-0" />
            </button>
          );
        })}
      </div>
    </section>
  );
};

interface SavedDesignsPageProps {
  savedDesigns: SavedDesign[];
  templates: InvitationTemplate[];
  onOpenDesign: (design: SavedDesign) => void;
  onDeleteDesign: (id: string) => void;
  onExportBackup: () => void;
  onImportBackup: (json: string) => { importedCount: number; error?: string };
  onBrowseTemplates: () => void;
}

export const SavedDesignsPage: React.FC<SavedDesignsPageProps> = ({
  savedDesigns,
  templates,
  onOpenDesign,
  onDeleteDesign,
  onExportBackup,
  onImportBackup,
  onBrowseTemplates,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = onImportBackup(String(reader.result || ''));
      if (res.error) {
        setImportStatus(res.error);
      } else {
        setImportStatus(`Imported ${res.importedCount} saved design(s) into local storage.`);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">
            My Saved Designs
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Stored 100% locally in your browser. Zero cloud uploads or external APIs.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-white dark:bg-[#131624] border border-slate-200 dark:border-[#24283D] text-slate-700 dark:text-slate-200 hover:border-[#7C5CFC] transition-colors cursor-pointer"
          >
            <FileUp className="w-3.5 h-3.5" />
            <span>Import JSON</span>
          </button>
          <button
            type="button"
            onClick={onExportBackup}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-white dark:bg-[#131624] border border-slate-200 dark:border-[#24283D] text-slate-700 dark:text-slate-200 hover:border-[#7C5CFC] transition-colors cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Export Backup</span>
          </button>
        </div>
      </div>

      {importStatus && (
        <div className="mb-6 px-4 py-3 rounded-xl bg-[#7C5CFC]/10 border border-[#7C5CFC]/30 text-xs text-slate-800 dark:text-slate-200 flex items-center justify-between">
          <span>{importStatus}</span>
          <button
            type="button"
            onClick={() => setImportStatus(null)}
            className="text-slate-400 hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {savedDesigns.length === 0 ? (
        <div className="rounded-2xl bg-slate-50 dark:bg-[#0E1019] border border-slate-200 dark:border-[#1E2235] p-12 text-center">
          <Layers className="w-8 h-8 text-[#7C5CFC] mx-auto mb-3" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
            No saved invitations yet
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-6">
            Open any template, customize the text or couple portrait, and click Generate to save a copy locally.
          </p>
          <button
            type="button"
            onClick={onBrowseTemplates}
            className="px-5 py-2.5 rounded-lg bg-[#7C5CFC] hover:bg-[#6A48F5] text-white text-xs font-semibold cursor-pointer"
          >
            Browse Templates
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {savedDesigns.map((design) => {
            const tpl = templates.find((t) => t.id === design.templateId);
            if (!tpl) return null;
            return (
              <SavedDesignCard
                key={design.id}
                design={design}
                template={tpl}
                onOpen={() => onOpenDesign(design)}
                onDelete={() => onDeleteDesign(design.id)}
              />
            );
          })}
        </div>
      )}
    </section>
  );
};

const SavedDesignCard: React.FC<{
  design: SavedDesign;
  template: InvitationTemplate;
  onOpen: () => void;
  onDelete: () => void;
}> = ({ design, template, onOpen, onDelete }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  const handleDownload = async () => {
    if (!svgRef.current) return;
    await exportInvitationToPng({
      artworkSrc: template.artworkSrc,
      secondaryArtworks: template.secondaryArtworks,
      frameComposition: template.frameComposition,
      palette: template.palette,
      customPhotoDataUrl: design.customPhotoDataUrl,
      overlaySvg: svgRef.current,
      filename: `${(design.values.name1 || 'invitation').toLowerCase()}-${(design.values.name2 || 'card').toLowerCase()}.png`,
    });
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-[#0E1019] border border-slate-200 dark:border-[#1E2235] overflow-hidden flex flex-col">
      <div
        onClick={onOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen();
          }
        }}
        className="aspect-[9/16] bg-[#121420] overflow-hidden cursor-pointer"
      >
        <InvitationCardArt
          template={template}
          values={design.values}
          customPhotoDataUrl={design.customPhotoDataUrl}
          styleOverrides={design.styleOverrides}
          svgRef={svgRef}
        />
      </div>
      <div className="p-4 flex items-center justify-between gap-2 border-t border-slate-200 dark:border-[#1E2235]">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
            {design.values.name1 || 'Untitled'} &amp; {design.values.name2 || 'Design'}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
            {design.category} · {new Date(design.updatedAt).toLocaleDateString()}
          </p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleDownload}
            title="Download PNG"
            aria-label="Download PNG"
            className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-[#191C28] text-slate-700 dark:text-slate-200 hover:text-[#7C5CFC] flex items-center justify-center cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onDelete}
            title="Delete saved design"
            aria-label="Delete saved design"
            className="w-8 h-8 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 flex items-center justify-center cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const LearnPage: React.FC<{ onBackHome: () => void }> = ({ onBackHome }) => (
  <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight mb-3">
      How HynoLabs Offline Studio Works
    </h1>
    <p className="text-sm text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
      Create wedding, engagement, nikah, sangeet, haldi, and reception cards directly in your browser without external APIs or accounts.
    </p>
    <div className="space-y-6">
      {[
        {
          title: '01. Pick a Template & Search by Motif',
          body: 'Use the category tabs or search bar to filter by ceremony, color theme, or architectural motif such as lotus, peacock, dome, or marigold.',
        },
        {
          title: '02. Customize Every Text Line & Upload a Local Photo',
          body: 'Edit names, dates, times, and venue details live on the card. Optionally upload a couple photo from your device — it is masked and stored strictly inside your browser.',
        },
        {
          title: '03. Instant Local Generation & High-Res PNG Export',
          body: 'Click Generate to save your customized card to My Designs in localStorage, or download a 1080×1920 PNG ready for WhatsApp, print, or social sharing.',
        },
      ].map((step) => (
        <div
          key={step.title}
          className="p-6 rounded-2xl bg-white dark:bg-[#0E1019] border border-slate-200 dark:border-[#1E2235]"
        >
          <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-2">
            {step.title}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {step.body}
          </p>
        </div>
      ))}
    </div>
    <button
      type="button"
      onClick={onBackHome}
      className="mt-8 px-5 py-2.5 rounded-lg bg-[#7C5CFC] hover:bg-[#6A48F5] text-white text-xs font-semibold cursor-pointer"
    >
      Explore Templates
    </button>
  </section>
);

export const AboutPage: React.FC<{ onBackHome: () => void }> = ({ onBackHome }) => (
  <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
    <div className="flex items-center gap-2.5 text-[#7C5CFC] mb-3">
      <ShieldCheck className="w-5 h-5" />
      <span className="text-xs font-semibold uppercase tracking-wider">
        100% Local &amp; Private
      </span>
    </div>
    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
      About HynoLabs Banner Studio
    </h1>
    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
      HynoLabs is a self-contained invitation and banner design studio engineered to run completely inside your browser. Every template illustration, typographic composition, and PNG export executes client-side using vector rendering and HTML5 Canvas.
    </p>
    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
      No personal names, venue addresses, or family photos are ever transmitted to external servers or third-party APIs. All drafts, favorites, and saved designs reside in your device&apos;s local storage and can be exported as a JSON backup at any time.
    </p>
    <button
      type="button"
      onClick={onBackHome}
      className="px-5 py-2.5 rounded-lg bg-[#7C5CFC] hover:bg-[#6A48F5] text-white text-xs font-semibold cursor-pointer"
    >
      Return to Gallery
    </button>
  </section>
);

export const LegalModal: React.FC<{
  topic: string | null;
  onClose: () => void;
}> = ({ topic, onClose }) => {
  if (!topic) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="max-w-md w-full rounded-2xl bg-white dark:bg-[#101320] border border-slate-200 dark:border-[#23273E] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {topic}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
          HynoLabs operates strictly offline inside your browser without external API requests, analytics trackers, or remote databases. Your customized invitation fields, uploaded photos, and saved templates remain exclusively in local browser storage on your device.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-[#7C5CFC] hover:bg-[#6A48F5] text-white text-xs font-semibold cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
};
