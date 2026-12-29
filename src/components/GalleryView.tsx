import React, { useMemo, useState } from 'react';
import { ArrowLeft, Heart, Search, X } from 'lucide-react';
import {
  ART_TRADITIONS,
  ArtTraditionFilter,
  CATEGORIES,
  Category,
  CULTURES,
  CultureFilter,
  InvitationTemplate,
  StyleOverrides,
} from '../types/template';
import { InvitationCardArt } from './InvitationCardArt';

interface GalleryViewProps {
  templates: InvitationTemplate[];
  activeCategory: Category;
  activeCulture: CultureFilter;
  activeTradition: ArtTraditionFilter;
  onSelectCategory: (cat: Category) => void;
  onSelectCulture: (culture: CultureFilter) => void;
  onSelectTradition: (tradition: ArtTraditionFilter) => void;
  onSelectTemplate: (template: InvitationTemplate) => void;
  favorites: string[];
  onToggleFavorite: (templateId: string) => void;
  draftValuesByTemplate: Record<string, Record<string, string>>;
  draftStyleOverridesByTemplate?: Record<string, StyleOverrides>;
}

const PAGE_SIZE = 72;

export const GalleryView: React.FC<GalleryViewProps> = ({
  templates,
  activeCategory,
  activeCulture,
  activeTradition,
  onSelectCategory,
  onSelectCulture,
  onSelectTradition,
  onSelectTemplate,
  favorites,
  onToggleFavorite,
  draftValuesByTemplate,
  draftStyleOverridesByTemplate = {},
}) => {
  const [searchInput, setSearchInput] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredTemplates = useMemo(() => {
    const q = (appliedQuery || searchInput).trim().toLowerCase();
    return templates.filter((t) => {
      if (activeCategory !== 'All' && t.category !== activeCategory) {
        return false;
      }
      if (activeCulture !== 'All' && t.culture !== activeCulture) {
        return false;
      }
      if (activeTradition !== 'All Styles' && t.artTradition !== activeTradition) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        t.title,
        t.category,
        t.culture,
        t.artTradition,
        ...t.promptKeywords,
        ...t.fields.map((f) => f.value),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [templates, activeCategory, activeCulture, activeTradition, appliedQuery, searchInput]);

  const displayedTemplates = filteredTemplates.slice(0, visibleCount);
  const hasMore = visibleCount < filteredTemplates.length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedQuery(searchInput);
    setVisibleCount(PAGE_SIZE);
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setAppliedQuery('');
    setVisibleCount(PAGE_SIZE);
  };

  const resetAllFilters = () => {
    handleClearSearch();
    onSelectCategory('All');
    onSelectCulture('All');
    onSelectTradition('All Styles');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section className="max-w-[1180px] mx-auto px-4 sm:px-6 pt-7 pb-8">
      {/* Search Bar Matching Screenshot */}
      <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto mb-5">
        <div className="flex items-center gap-2 rounded-full bg-white dark:bg-[#11131F] border border-slate-200 dark:border-[#23273C] pl-4 pr-1.5 py-1.5 shadow-sm focus-within:border-[#7C5CFC] transition-colors">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              setAppliedQuery(e.target.value);
            }}
            placeholder="Search prompts in this category..."
            aria-label="Search invitation prompts"
            className="w-full bg-transparent text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
          />
          {searchInput && (
            <button
              type="button"
              onClick={handleClearSearch}
              aria-label="Clear search"
              className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="submit"
            className="px-4 py-1.5 rounded-full bg-[#7C5CFC] hover:bg-[#6A48F5] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            Search
          </button>
        </div>
      </form>

      {/* Centered Category Pills Matching Screenshot */}
      <div
        role="tablist"
        aria-label="Invitation categories"
        className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-2 mb-4"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                onSelectCategory(category);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`px-3 py-1 rounded-full text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-[#08090F] shadow-sm font-semibold'
                  : 'bg-slate-100 dark:bg-[#131624] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-[#202438] hover:border-slate-300 dark:hover:border-[#323854]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Discreet Single-Line Culture & Heritage Art Filter Strip */}
      <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2 mb-6 text-[11px] text-slate-500 dark:text-slate-400">
        <div className="flex flex-wrap items-center gap-1">
          {CULTURES.map((culture) => {
            const active = activeCulture === culture;
            return (
              <button
                key={culture}
                type="button"
                onClick={() => {
                  onSelectCulture(culture);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  active
                    ? 'text-[#7C5CFC] dark:text-white font-semibold bg-[#7C5CFC]/10'
                    : 'hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {culture}
              </button>
            );
          })}
          <span className="mx-1 text-slate-300 dark:text-slate-700">|</span>
          {ART_TRADITIONS.map((trad) => {
            const active = activeTradition === trad;
            return (
              <button
                key={trad}
                type="button"
                onClick={() => {
                  onSelectTradition(trad);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  active
                    ? 'text-[#7C5CFC] dark:text-white font-semibold bg-[#7C5CFC]/10'
                    : 'hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {trad}
              </button>
            );
          })}
        </div>
        <span className="tabular-nums opacity-80">{filteredTemplates.length} designs</span>
      </div>

      {/* Empty State */}
      {displayedTemplates.length === 0 ? (
        <div className="max-w-md mx-auto text-center py-20 px-6 rounded-2xl bg-slate-50 dark:bg-[#10121D] border border-slate-200 dark:border-[#1E2234]">
          <p className="text-base font-semibold text-slate-900 dark:text-white mb-2">
            No matching templates found
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-5">
            Try another keyword or clear your region and art filters.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="px-4 py-2 rounded-lg bg-[#7C5CFC] hover:bg-[#6A48F5] text-white text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        /* Crisp Elevated 6-Column Portrait Showcase Grid */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {displayedTemplates.map((tpl) => {
            const isFav = favorites.includes(tpl.id);
            const draftVals = draftValuesByTemplate[tpl.id];
            const draftStyles = draftStyleOverridesByTemplate[tpl.id];

            return (
              <div
                key={tpl.id}
                onClick={() => onSelectTemplate(tpl)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectTemplate(tpl);
                  }
                }}
                className="card-foil-shimmer group relative aspect-[9/16] rounded-xl overflow-hidden bg-[#121420] border border-slate-200/75 dark:border-[#24283D] shadow-sm hover:-translate-y-1 hover:shadow-[0_18px_42px_-12px_rgba(124,92,252,0.38)] hover:border-[#7C5CFC]/65 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFC]"
              >
                <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.035]">
                  <InvitationCardArt
                    template={tpl}
                    values={draftVals}
                    styleOverrides={draftStyles}
                  />
                </div>

                {/* Subtle Favorite Toggle */}
                <button
                  type="button"
                  aria-label={isFav ? 'Remove from favorites' : 'Save to favorites'}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(tpl.id);
                  }}
                  className={`absolute top-2 right-2 z-20 w-7 h-7 rounded-full flex items-center justify-center backdrop-blur-md transition-opacity cursor-pointer ${
                    isFav
                      ? 'bg-rose-500 text-white opacity-100'
                      : 'bg-black/45 text-white/90 opacity-0 group-hover:opacity-100 hover:bg-black/65'
                  }`}
                >
                  <Heart className={`w-3 h-3 ${isFav ? 'fill-current' : ''}`} />
                </button>

                {/* Hover Caption Scrim */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-2.5 bg-gradient-to-t from-black/90 via-black/55 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <p className="text-[11px] font-semibold text-white truncate">
                    {tpl.title}
                  </p>
                  <p className="text-[10px] text-slate-300 truncate">
                    {tpl.culture} · {tpl.artTradition}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Load More & Browse All Categories Controls Matching Screenshot */}
      <div className="mt-10 flex flex-col items-center gap-4">
        {hasMore && (
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="px-6 py-2 rounded-full bg-[#7C5CFC] hover:bg-[#6A48F5] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer tabular-nums"
            >
              Load More ({filteredTemplates.length - visibleCount} remaining)
            </button>
            <button
              type="button"
              onClick={() => setVisibleCount(filteredTemplates.length)}
              className="px-4 py-2 rounded-full bg-slate-100 dark:bg-[#131624] border border-slate-200 dark:border-[#23273C] hover:border-[#7C5CFC] text-slate-700 dark:text-slate-300 text-xs font-medium transition-colors cursor-pointer"
            >
              Show All {filteredTemplates.length}
            </button>
          </div>
        )}

        {(activeCategory !== 'All' || activeCulture !== 'All' || activeTradition !== 'All Styles') && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Browse All Categories</span>
          </button>
        )}
      </div>
    </section>
  );
};
