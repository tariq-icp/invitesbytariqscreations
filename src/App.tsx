import { useCallback, useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { GalleryView } from './components/GalleryView';
import { ActivePage, Navbar } from './components/Navbar';
import {
  AboutPage,
  CategoriesPage,
  LearnPage,
  LegalModal,
  SavedDesignsPage,
} from './components/SecondaryViews';
import { StudioView } from './components/StudioView';
import { TEMPLATES } from './data/templates';
import {
  ArtTraditionFilter,
  Category,
  CultureFilter,
  InvitationTemplate,
  SavedDesign,
  StyleOverrides,
  TemplateDraft,
} from './types/template';
import {
  clearDraft,
  deleteSavedDesign,
  exportLocalLibraryJson,
  importLocalLibraryJson,
  loadDrafts,
  loadFavorites,
  loadPreferences,
  loadSavedDesigns,
  saveDesign,
  saveDraft,
  savePreferences,
  toggleFavorite as toggleFavoriteStorage,
} from './utils/storage';

export default function App() {
  const [prefs, setPrefs] = useState(() => loadPreferences());
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedTemplate, setSelectedTemplate] = useState<InvitationTemplate | null>(null);
  const [editingDesign, setEditingDesign] = useState<SavedDesign | null>(null);

  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>(() => loadSavedDesigns());
  const [drafts, setDrafts] = useState<Record<string, TemplateDraft>>(() => loadDrafts());
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [legalTopic, setLegalTopic] = useState<string | null>(null);

  // Sync Tailwind dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (prefs.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    savePreferences(prefs);
  }, [prefs]);

  const draftValuesByTemplate = useMemo(() => {
    const map: Record<string, Record<string, string>> = {};
    for (const [id, draft] of Object.entries(drafts)) {
      map[id] = draft.values;
    }
    return map;
  }, [drafts]);

  const draftStyleOverridesByTemplate = useMemo(() => {
    const map: Record<string, StyleOverrides> = {};
    for (const [id, draft] of Object.entries(drafts)) {
      if (draft.styleOverrides) {
        map[id] = draft.styleOverrides;
      }
    }
    return map;
  }, [drafts]);

  const handleToggleTheme = () => {
    setPrefs((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const handleSelectCategory = (cat: Category) => {
    setPrefs((prev) => ({ ...prev, activeCategory: cat }));
  };

  const handleSelectCulture = (culture: CultureFilter) => {
    setPrefs((prev) => ({ ...prev, activeCulture: culture }));
  };

  const handleSelectTradition = (tradition: ArtTraditionFilter) => {
    setPrefs((prev) => ({ ...prev, activeTradition: tradition }));
  };

  const handleNavigate = (page: ActivePage) => {
    setSelectedTemplate(null);
    setEditingDesign(null);
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTemplate = (tpl: InvitationTemplate) => {
    setEditingDesign(null);
    setSelectedTemplate(tpl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSavedDesign = (design: SavedDesign) => {
    const tpl = TEMPLATES.find((t) => t.id === design.templateId);
    if (!tpl) return;
    setEditingDesign(design);
    setSelectedTemplate(tpl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFavorite = (templateId: string) => {
    const next = toggleFavoriteStorage(templateId);
    setFavorites(next);
  };

  const handleAutoSaveDraft = useCallback(
    (
      values: Record<string, string>,
      customPhotoDataUrl: string | null,
      styleOverrides?: StyleOverrides
    ) => {
      if (!selectedTemplate) return;
      const draft: TemplateDraft = {
        templateId: selectedTemplate.id,
        values,
        customPhotoDataUrl,
        styleOverrides,
        updatedAt: Date.now(),
      };
      saveDraft(draft);
      setDrafts((prev) => ({ ...prev, [selectedTemplate.id]: draft }));
    },
    [selectedTemplate]
  );

  const handleResetDraft = useCallback(() => {
    if (!selectedTemplate) return;
    clearDraft(selectedTemplate.id);
    setDrafts((prev) => {
      const next = { ...prev };
      delete next[selectedTemplate.id];
      return next;
    });
  }, [selectedTemplate]);

  const handleSaveGeneratedDesign = useCallback(
    (
      values: Record<string, string>,
      customPhotoDataUrl: string | null,
      existingDesignId?: string | null,
      styleOverrides?: StyleOverrides
    ): SavedDesign => {
      if (!selectedTemplate) {
        throw new Error('No template selected');
      }
      const now = Date.now();
      const existing = existingDesignId
        ? savedDesigns.find((d) => d.id === existingDesignId)
        : undefined;

      const design: SavedDesign = {
        id: existing?.id ?? `design-${now}-${Math.random().toString(36).slice(2, 7)}`,
        templateId: selectedTemplate.id,
        templateTitle: selectedTemplate.title,
        category: selectedTemplate.category,
        values,
        customPhotoDataUrl,
        styleOverrides,
        createdAt: existing?.createdAt ?? now,
        updatedAt: now,
      };
      const res = saveDesign(design);
      setSavedDesigns(res.designs);
      setEditingDesign(design);
      return design;
    },
    [selectedTemplate, savedDesigns]
  );

  const handleDeleteSavedDesign = (id: string) => {
    const next = deleteSavedDesign(id);
    setSavedDesigns(next);
  };

  const handleExportBackup = () => {
    const json = exportLocalLibraryJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hynolabs-local-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (json: string) => {
    const result = importLocalLibraryJson(json);
    setSavedDesigns(loadSavedDesigns());
    setFavorites(loadFavorites());
    return result;
  };

  const activeDraft = selectedTemplate ? drafts[selectedTemplate.id] : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#08090F] text-slate-900 dark:text-slate-100 transition-colors">
      <Navbar
        activePage={selectedTemplate ? 'home' : activePage}
        onNavigate={handleNavigate}
        theme={prefs.theme}
        onToggleTheme={handleToggleTheme}
        savedCount={savedDesigns.length}
      />

      <main className="flex-1">
        {selectedTemplate ? (
          <StudioView
            template={selectedTemplate}
            initialValues={editingDesign?.values ?? activeDraft?.values}
            initialPhotoDataUrl={
              editingDesign?.customPhotoDataUrl ?? activeDraft?.customPhotoDataUrl ?? null
            }
            initialStyleOverrides={
              editingDesign?.styleOverrides ?? activeDraft?.styleOverrides
            }
            editingDesignId={editingDesign?.id ?? null}
            isFavorite={favorites.includes(selectedTemplate.id)}
            onToggleFavorite={() => handleToggleFavorite(selectedTemplate.id)}
            onBack={() => {
              setSelectedTemplate(null);
              setEditingDesign(null);
            }}
            onAutoSaveDraft={handleAutoSaveDraft}
            onSaveGeneratedDesign={handleSaveGeneratedDesign}
            onResetDraft={handleResetDraft}
          />
        ) : activePage === 'categories' ? (
          <CategoriesPage
            templates={TEMPLATES}
            onPickCategory={(cat) => {
              handleSelectCategory(cat);
              setActivePage('home');
            }}
          />
        ) : activePage === 'saved' ? (
          <SavedDesignsPage
            savedDesigns={savedDesigns}
            templates={TEMPLATES}
            onOpenDesign={handleOpenSavedDesign}
            onDeleteDesign={handleDeleteSavedDesign}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
            onBrowseTemplates={() => setActivePage('home')}
          />
        ) : activePage === 'learn' ? (
          <LearnPage onBackHome={() => setActivePage('home')} />
        ) : activePage === 'about' ? (
          <AboutPage onBackHome={() => setActivePage('home')} />
        ) : (
          <GalleryView
            templates={TEMPLATES}
            activeCategory={prefs.activeCategory}
            activeCulture={prefs.activeCulture}
            activeTradition={prefs.activeTradition}
            onSelectCategory={handleSelectCategory}
            onSelectCulture={handleSelectCulture}
            onSelectTradition={handleSelectTradition}
            onSelectTemplate={handleSelectTemplate}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            draftValuesByTemplate={draftValuesByTemplate}
            draftStyleOverridesByTemplate={draftStyleOverridesByTemplate}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenLegalModal={(topic) => setLegalTopic(topic)}
      />

      <LegalModal topic={legalTopic} onClose={() => setLegalTopic(null)} />
    </div>
  );
}
