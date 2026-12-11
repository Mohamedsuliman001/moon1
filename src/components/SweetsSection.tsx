import { useState } from 'react';
import { HOME_IMAGES, SWEET_ITEMS } from '../data/cafeData';
import type { Language, Translations } from '../i18n/translations';
import {
  filterSweetsItems,
  formatPrice,
  type SweetCategory,
} from '../utils/cafeLogic';

interface SweetsSectionProps {
  lang: Language;
  t: Translations;
  searchQuery: string;
  onClearSearch: () => void;
}

const SWEET_CATEGORIES: SweetCategory[] = ['All', 'Cakes', 'Pastries', 'Specialty'];

export function SweetsSection({ lang, t, searchQuery, onClearSearch }: SweetsSectionProps) {
  const isAr = lang === 'ar';
  const [selectedCategory, setSelectedCategory] = useState<SweetCategory>('All');

  const filteredItems = filterSweetsItems(SWEET_ITEMS, selectedCategory, searchQuery);

  return (
    <section
      id="sweets"
      aria-labelledby="sweets-heading"
      className="scroll-mt-20 py-14 sm:py-16 bg-[#EFE3D3]/45 border-t border-[#3B2314]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2
            id="sweets-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#2E1A0F]"
          >
            {t.sweets.title}
          </h2>

          <div
            role="tablist"
            aria-label={t.sweets.title}
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FFFDF9] rounded-lg border border-[#3B2314]/12"
          >
            {SWEET_CATEGORIES.map((category) => {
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
                  {t.sweets.categories[category]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Editorial Patisserie Photography */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[260px] rounded-xl overflow-hidden bg-[#E5D3BC] border border-[#3B2314]/12">
              <img
                src={HOME_IMAGES.sweetsSpread}
                alt={isAr ? 'كيك الشوكولاتة وكرواسون الزبدة في مقهى القمر' : 'Chocolate cake and butter croissant at Moon Café'}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Clean Artisan Sweets Price List */}
          <div className="lg:col-span-7 bg-[#FFFDF9] rounded-xl p-6 sm:p-7 border border-[#3B2314]/12 flex flex-col justify-center">
            {filteredItems.length === 0 ? (
              <div className="py-8 text-center space-y-3">
                <p className="font-display text-lg font-bold text-[#2E1A0F]">{t.sweets.emptyTitle}</p>
                <div className="flex justify-center gap-3">
                  {selectedCategory !== 'All' && (
                    <button
                      type="button"
                      onClick={() => setSelectedCategory('All')}
                      className="px-4 py-2 rounded-lg bg-[#3B2314] text-[#FAF5EE] text-xs font-semibold"
                    >
                      {t.sweets.showAll}
                    </button>
                  )}
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={onClearSearch}
                      className="px-4 py-2 rounded-lg bg-[#EFE3D3] text-[#3B2314] text-xs font-semibold"
                    >
                      {t.sweets.clearSearch}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <ul className="divide-y divide-[#3B2314]/10">
                {filteredItems.map((sweet) => (
                  <li
                    key={sweet.id}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold text-[#2E1A0F]">
                        {isAr ? sweet.arabicName : sweet.name}
                      </h3>
                      <p className="text-xs text-[#7A4E2D] mt-0.5">
                        {isAr ? sweet.arabicNotes : sweet.notes} ·{' '}
                        {isAr ? sweet.arabicServing : sweet.serving}
                      </p>
                    </div>
                    <span
                      dir="ltr"
                      className="font-mono-tech text-sm sm:text-base font-bold text-[#2E1A0F] tabular-nums shrink-0"
                    >
                      {formatPrice(sweet.price)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
