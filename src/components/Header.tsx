import { useState } from 'react';
import { Languages, Menu as MenuIcon, Search, X } from 'lucide-react';
import type { Language, Translations } from '../i18n/translations';
import type { PageId } from '../utils/cafeLogic';

interface HeaderProps {
  lang: Language;
  t: Translations;
  activePage: PageId;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onToggleLanguage: () => void;
  onNavigatePage: (page: PageId) => void;
  onNavigateHomeSection: (sectionId: string) => void;
}

export function Header({
  lang,
  t,
  activePage,
  searchQuery,
  onSearchChange,
  onToggleLanguage,
  onNavigatePage,
  onNavigateHomeSection,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pageLinks: Array<{ id: PageId; label: string }> = [
    { id: 'home', label: t.pages.home },
    { id: 'gallery', label: t.pages.gallery },
    { id: 'audio', label: t.pages.audio },
    { id: 'video', label: t.pages.video },
  ];

  const handlePageSelect = (page: PageId) => {
    onNavigatePage(page);
    setMobileMenuOpen(false);
  };

  const handleSearchInput = (value: string) => {
    onSearchChange(value);
    if (value.trim() && activePage !== 'home') {
      onNavigatePage('home');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#2E1A0F]/95 backdrop-blur-md text-[#FAF5EE] border-b border-[#5C3A21]/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handlePageSelect('home')}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
        >
          <svg
            viewBox="0 0 40 40"
            className="w-8 h-8 shrink-0 text-[#EFE3D3] transition-transform duration-200 group-hover:scale-105"
            aria-hidden="true"
          >
            <circle cx="20" cy="20" r="18.5" fill="#3B2314" stroke="#E5D3BC" strokeWidth="1.5" />
            <path d="M24.2 10.5a8.5 8.5 0 1 0 5.3 13.8 7 7 0 0 1-5.3-13.8Z" fill="#FAF5EE" />
            <path
              d="M12.5 22.5h12v3.2a4.8 4.8 0 0 1-4.8 4.8h-2.4a4.8 4.8 0 0 1-4.8-4.8v-3.2Z"
              fill="#E5D3BC"
            />
          </svg>
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#FFFDF9] whitespace-nowrap">
            {t.brandName}
          </span>
        </button>

        {/* Zone 2: Clean Typographic 4-Page Navigation Links */}
        <nav
          aria-label={lang === 'ar' ? 'الصفحات الرئيسية' : 'Main Navigation'}
          className="hidden md:flex items-center gap-7"
        >
          {pageLinks.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                data-testid={`nav-page-${link.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handlePageSelect(link.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#FFFDF9]'
                    : 'text-[#EFE3D3]/75 hover:text-[#FFFDF9]'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#EFE3D3]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Compact Search + Language Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative hidden sm:block w-40 lg:w-48">
            <Search
              className="w-3.5 h-3.5 text-[#E5D3BC]/70 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchInput(e.target.value)}
              placeholder={t.search.placeholder}
              aria-label={t.search.ariaLabel}
              className="w-full ps-8 pe-7 py-1.5 rounded-lg bg-[#3B2314]/90 text-[#FAF5EE] placeholder:text-[#E5D3BC]/60 text-xs border border-[#7A4E2D]/40 focus:border-[#E5D3BC] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label={t.search.clearAria}
                className="absolute top-1/2 -translate-y-1/2 end-2 text-[#E5D3BC] hover:text-[#FFFDF9]"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            data-testid="lang-toggle"
            onClick={onToggleLanguage}
            aria-label={t.switchLangAria}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#EFE3D3] hover:bg-[#FFFDF9] text-[#2E1A0F] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <Languages className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t.switchLangLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.search.closeMenuAria : t.search.openMenuAria}
            className="md:hidden p-2 rounded-lg bg-[#3B2314] text-[#FAF5EE] hover:bg-[#5C3A21] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <MenuIcon className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#2E1A0F] border-t border-[#5C3A21]/50 px-4 py-4 space-y-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#E5D3BC]/70 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchInput(e.target.value)}
              placeholder={t.search.placeholder}
              aria-label={t.search.ariaLabel}
              className="w-full ps-9 pe-8 py-2 rounded-lg bg-[#3B2314] text-[#FAF5EE] placeholder:text-[#E5D3BC]/60 text-sm border border-[#7A4E2D]/40"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {pageLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handlePageSelect(link.id)}
                  className={`px-3.5 py-2.5 rounded-lg text-sm font-medium text-start transition-colors ${
                    isActive
                      ? 'bg-[#5C3A21] text-[#FFFDF9]'
                      : 'bg-[#3B2314]/80 text-[#EFE3D3] hover:bg-[#3B2314]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[#5C3A21]/40 flex flex-wrap gap-3 text-xs text-[#E5D3BC]">
            {(['menu', 'sweets', 'about', 'contact'] as const).map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => {
                  onNavigateHomeSection(sec);
                  setMobileMenuOpen(false);
                }}
                className="hover:text-[#FFFDF9]"
              >
                {t.homeSections[sec]}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
