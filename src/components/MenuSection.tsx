import { useState } from 'react';
import { MENU_ITEMS } from '../data/cafeData';
import type { Language, Translations } from '../i18n/translations';
import {
  filterMenuItems,
  formatPrice,
  type DrinkCategory,
} from '../utils/cafeLogic';

interface MenuSectionProps {
  lang: Language;
  t: Translations;
  searchQuery: string;
  onClearSearch: () => void;
}

const DRINK_CATEGORIES: DrinkCategory[] = [
  'All',
  'Hot Coffee',
  'Iced Coffee',
  'Juices & Tea',
];

export function MenuSection({ lang, t, searchQuery, onClearSearch }: MenuSectionProps) {
  const isAr = lang === 'ar';
  const [selectedCategory, setSelectedCategory] = useState<DrinkCategory>('All');

  const filteredItems = filterMenuItems(MENU_ITEMS, selectedCategory, searchQuery);
  const visualItems = filteredItems.filter((item) => Boolean(item.image));
  const listItems = filteredItems.filter((item) => !item.image);

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="scroll-mt-20 py-14 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Clean Section Header + Segmented Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2
            id="menu-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#2E1A0F]"
          >
            {t.menu.title}
          </h2>

          <div
            role="tablist"
            aria-label={t.menu.title}
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFE3D3] rounded-lg"
          >
            {DRINK_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#3B2314] text-[#FAF5EE]'
                      : 'text-[#3B2314] hover:text-[#2E1A0F]'
                  }`}
                >
                  {t.menu.categories[category]}
                </button>
              );
            })}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="bg-[#EFE3D3]/50 rounded-xl p-8 text-center border border-[#3B2314]/12 space-y-3">
            <p className="font-display text-lg font-bold text-[#2E1A0F]">{t.menu.emptyTitle}</p>
            <div className="flex justify-center gap-3">
              {selectedCategory !== 'All' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className="px-4 py-2 rounded-lg bg-[#3B2314] text-[#FAF5EE] text-xs font-semibold"
                >
                  {t.menu.showAll}
                </button>
              )}
              {searchQuery && (
                <button
                  type="button"
                  onClick={onClearSearch}
                  className="px-4 py-2 rounded-lg bg-[#FFFDF9] text-[#3B2314] border border-[#3B2314]/20 text-xs font-semibold"
                >
                  {t.menu.clearSearch}
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Signature Visual Cards */}
            {visualItems.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {visualItems.map((item) => (
                  <article
                    key={item.id}
                    className="group bg-[#FFFDF9] rounded-xl overflow-hidden border border-[#3B2314]/12 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="aspect-[4/3] bg-[#EFE3D3] overflow-hidden">
                      <img
                        src={item.image}
                        alt={isAr ? item.arabicName : item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-4 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold text-[#2E1A0F] truncate">
                          {isAr ? item.arabicName : item.name}
                        </h3>
                        <p className="text-xs text-[#7A4E2D] mt-0.5 truncate">
                          {isAr ? item.arabicNotes : item.notes}
                        </p>
                      </div>
                      <span
                        dir="ltr"
                        className="font-mono-tech text-sm font-bold text-[#2E1A0F] tabular-nums shrink-0"
                      >
                        {formatPrice(item.price)}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Clean Editorial Menu List for Specialty Drinks */}
            {listItems.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1 border-t border-[#3B2314]/12 pt-4">
                {listItems.map((item) => (
                  <div
                    key={item.id}
                    className="py-3.5 border-b border-[#3B2314]/10 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#2E1A0F]">
                        {isAr ? item.arabicName : item.name}
                      </h3>
                      <p className="text-xs text-[#7A4E2D] mt-0.5">
                        {isAr ? item.arabicNotes : item.notes} ·{' '}
                        <span dir="ltr" className="font-mono-tech">
                          {item.size}
                        </span>
                      </p>
                    </div>
                    <span
                      dir="ltr"
                      className="font-mono-tech text-sm font-bold text-[#2E1A0F] tabular-nums shrink-0"
                    >
                      {formatPrice(item.price)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
