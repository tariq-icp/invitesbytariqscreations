import { SavedDesign, TemplateDraft, UserPreferences } from '../types/template';

const KEYS = {
  SAVED_DESIGNS: 'hynolabs_saved_designs_v1',
  DRAFTS: 'hynolabs_drafts_v1',
  FAVORITES: 'hynolabs_favorites_v1',
  PREFS: 'hynolabs_prefs_v1',
} as const;

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSet(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadSavedDesigns(): SavedDesign[] {
  return safeParse<SavedDesign[]>(localStorage.getItem(KEYS.SAVED_DESIGNS), []);
}

export function saveDesign(design: SavedDesign): { ok: boolean; designs: SavedDesign[] } {
  const existing = loadSavedDesigns();
  const idx = existing.findIndex((d) => d.id === design.id);
  const updated =
    idx >= 0
      ? existing.map((d, i) => (i === idx ? design : d))
      : [design, ...existing];
  const ok = safeSet(KEYS.SAVED_DESIGNS, updated);
  return { ok, designs: updated };
}

export function deleteSavedDesign(id: string): SavedDesign[] {
  const updated = loadSavedDesigns().filter((d) => d.id !== id);
  safeSet(KEYS.SAVED_DESIGNS, updated);
  return updated;
}

export function clearAllSavedDesigns(): void {
  localStorage.removeItem(KEYS.SAVED_DESIGNS);
}

export function loadDrafts(): Record<string, TemplateDraft> {
  return safeParse<Record<string, TemplateDraft>>(localStorage.getItem(KEYS.DRAFTS), {});
}

export function loadDraftForTemplate(templateId: string): TemplateDraft | null {
  const drafts = loadDrafts();
  return drafts[templateId] ?? null;
}

export function saveDraft(draft: TemplateDraft): boolean {
  const drafts = loadDrafts();
  drafts[draft.templateId] = draft;
  return safeSet(KEYS.DRAFTS, drafts);
}

export function clearDraft(templateId: string): void {
  const drafts = loadDrafts();
  delete drafts[templateId];
  safeSet(KEYS.DRAFTS, drafts);
}

export function loadFavorites(): string[] {
  return safeParse<string[]>(localStorage.getItem(KEYS.FAVORITES), []);
}

export function toggleFavorite(templateId: string): string[] {
  const current = loadFavorites();
  const next = current.includes(templateId)
    ? current.filter((id) => id !== templateId)
    : [...current, templateId];
  safeSet(KEYS.FAVORITES, next);
  return next;
}

export function loadPreferences(): UserPreferences {
  const parsed = safeParse<Partial<UserPreferences>>(localStorage.getItem(KEYS.PREFS), {});
  return {
    theme: parsed.theme === 'light' ? 'light' : 'dark',
    activeCategory: parsed.activeCategory ?? 'All',
    activeCulture: parsed.activeCulture ?? 'All',
    activeTradition: parsed.activeTradition ?? 'All Styles',
  };
}

export function savePreferences(prefs: UserPreferences): void {
  safeSet(KEYS.PREFS, prefs);
}

export function exportLocalLibraryJson(): string {
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    savedDesigns: loadSavedDesigns(),
    drafts: loadDrafts(),
    favorites: loadFavorites(),
  };
  return JSON.stringify(payload, null, 2);
}

export function importLocalLibraryJson(jsonString: string): {
  importedCount: number;
  error?: string;
} {
  try {
    const parsed = JSON.parse(jsonString);
    if (!parsed || typeof parsed !== 'object') {
      return { importedCount: 0, error: 'Invalid backup file structure.' };
    }
    let importedCount = 0;
    if (Array.isArray(parsed.savedDesigns)) {
      const current = loadSavedDesigns();
      const map = new Map<string, SavedDesign>();
      for (const item of current) map.set(item.id, item);
      for (const item of parsed.savedDesigns) {
        if (item && item.id && item.templateId && item.values) {
          map.set(item.id, item as SavedDesign);
          importedCount++;
        }
      }
      safeSet(KEYS.SAVED_DESIGNS, Array.from(map.values()));
    }
    if (Array.isArray(parsed.favorites)) {
      const mergedFavs = Array.from(new Set([...loadFavorites(), ...parsed.favorites]));
      safeSet(KEYS.FAVORITES, mergedFavs);
    }
    return { importedCount };
  } catch {
    return { importedCount: 0, error: 'Could not parse JSON backup file.' };
  }
}
