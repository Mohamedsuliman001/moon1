/**
 * Moon Café — Pure Application, Routing & Template Validation Logic
 * Decoupled from React components for deterministic unit testing.
 */

export type Language = 'ar' | 'en';
export type PageId = 'home' | 'gallery' | 'audio' | 'video';

export type DrinkCategory = 'All' | 'Hot Coffee' | 'Iced Coffee' | 'Juices & Tea';
export type SweetCategory = 'All' | 'Cakes' | 'Pastries' | 'Specialty';

export type ImageSlotFormat = 'jpg' | 'png' | 'gif' | 'svg';
export type AudioSlotFormat = 'mp3' | 'wav' | 'ogg';
export type VideoSlotFormat = 'mp4' | 'webm';

export interface PublicMediaFile {
  url: string;
  fileName: string;
  ext: string;
  size: number;
}

export interface PublicMediaManifest {
  images: PublicMediaFile[];
  audio: PublicMediaFile[];
  video: PublicMediaFile[];
}

export interface MenuItem {
  id: string;
  name: string;
  arabicName: string;
  category: Exclude<DrinkCategory, 'All'>;
  price: number;
  size: string;
  notes: string;
  arabicNotes: string;
  image?: string;
  featured?: boolean;
}

export interface SweetItem {
  id: string;
  name: string;
  arabicName: string;
  category: Exclude<SweetCategory, 'All'>;
  price: number;
  serving: string;
  arabicServing: string;
  notes: string;
  arabicNotes: string;
  featured?: boolean;
}

export interface MediaTemplateSlot<F extends string> {
  id: string;
  format: F;
  label: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  mimeType: string;
  accept: string;
  allowedExtensions: string[];
  expectedPath: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export interface HomeSearchResult {
  drinks: MenuItem[];
  sweets: SweetItem[];
  totalCount: number;
}

function normalizeQuery(query: string): string {
  return query.trim().toLowerCase();
}

export function getDirectionForLanguage(lang: Language): 'rtl' | 'ltr' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

export function parsePageFromHash(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (cleaned === 'gallery' || cleaned === 'page/gallery') return 'gallery';
  if (cleaned === 'audio' || cleaned === 'page/audio') return 'audio';
  if (cleaned === 'video' || cleaned === 'page/video') return 'video';
  return 'home';
}

export function isAllowedFileExtension(fileName: string, allowedExtensions: string[]): boolean {
  const lower = fileName.trim().toLowerCase();
  return allowedExtensions.some((ext) => lower.endsWith(ext.toLowerCase()));
}

export function matchPublicFilesToSlot(
  files: PublicMediaFile[],
  allowedExtensions: string[]
): PublicMediaFile[] {
  const normalized = allowedExtensions.map((ext) => ext.replace(/^\./, '').toLowerCase());
  return files.filter((file) => normalized.includes(file.ext.toLowerCase()));
}

export function filterMenuItems(
  items: MenuItem[],
  category: DrinkCategory,
  query: string
): MenuItem[] {
  const q = normalizeQuery(query);
  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) return false;
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.arabicName.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.notes.toLowerCase().includes(q) ||
      item.arabicNotes.toLowerCase().includes(q)
    );
  });
}

export function filterSweetsItems(
  items: SweetItem[],
  category: SweetCategory,
  query: string
): SweetItem[] {
  const q = normalizeQuery(query);
  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) return false;
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.arabicName.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.notes.toLowerCase().includes(q) ||
      item.arabicNotes.toLowerCase().includes(q)
    );
  });
}

export function searchHomeMenuAndSweets(
  query: string,
  drinks: MenuItem[],
  sweets: SweetItem[]
): HomeSearchResult {
  const matchedDrinks = filterMenuItems(drinks, 'All', query);
  const matchedSweets = filterSweetsItems(sweets, 'All', query);
  return {
    drinks: matchedDrinks,
    sweets: matchedSweets,
    totalCount: matchedDrinks.length + matchedSweets.length,
  };
}

export function validateContactForm(
  values: ContactFormValues,
  lang: Language = 'ar'
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name =
      lang === 'ar'
        ? 'أدخل الاسم الكامل.'
        : 'Enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail || !emailPattern.test(trimmedEmail)) {
    errors.email =
      lang === 'ar'
        ? 'أدخل بريداً إلكترونياً صحيحاً.'
        : 'Enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message =
      lang === 'ar'
        ? 'اكتب رسالة من 10 أحرف على الأقل.'
        : 'Write at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  if (bytes < 1024 * 10) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${Math.round(bytes / 1024)} KB`;
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}
