import type { DrinkCategory, SweetCategory } from '../utils/cafeLogic';

export type Language = 'ar' | 'en';

export interface Translations {
  brandName: string;
  tagline: string;
  switchLangLabel: string;
  switchLangAria: string;
  pages: {
    home: string;
    gallery: string;
    audio: string;
    video: string;
  };
  homeSections: {
    menu: string;
    sweets: string;
    about: string;
    contact: string;
  };
  search: {
    placeholder: string;
    ariaLabel: string;
    clearAria: string;
    filteringBy: string;
    matchSingular: string;
    matchPlural: string;
    resetFilter: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    exploreMenu: string;
    openGalleryPage: string;
    mediaStripTitle: string;
    galleryCardSub: string;
    audioCardSub: string;
    videoCardSub: string;
  };
  menu: {
    title: string;
    emptyTitle: string;
    showAll: string;
    clearSearch: string;
    categories: Record<DrinkCategory, string>;
  };
  sweets: {
    title: string;
    emptyTitle: string;
    showAll: string;
    clearSearch: string;
    categories: Record<SweetCategory, string>;
  };
  about: {
    title: string;
    story: string;
    textLabTitle: string;
    textModes: {
      plain: string;
      formatted: string;
      hypertext: string;
      structured: string;
    };
    textFonts: {
      editorial: string;
      modern: string;
      mono: string;
    };
    textSizes: {
      sm: string;
      md: string;
      lg: string;
    };
  };
  templates: {
    backToHome: string;
    refreshFolder: string;
    emptySlot: string;
    sourcePublic: string;
    sourceLocal: string;
    chooseFileBtn: string;
    replaceFileBtn: string;
    removeFileBtn: string;
    invalidExtError: (expected: string) => string;
    galleryPage: {
      title: string;
      allFormats: string;
      zoomPreview: string;
      closeLightbox: string;
    };
    audioPage: {
      title: string;
    };
    videoPage: {
      title: string;
      speedLabel: string;
    };
  };
  contact: {
    title: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    hoursValue: string;
    mapTitle: string;
    zoomInAria: string;
    zoomOutAria: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    topics: string[];
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    receivedTitle: (count: number) => string;
    refPrefix: string;
  };
  footer: {
    tagline: string;
    topButton: string;
    topAria: string;
    copyright: (year: number) => string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  ar: {
    brandName: 'مقهى القمر',
    tagline: 'قهوة جيدة .. مزاج أفضل',
    switchLangLabel: 'English',
    switchLangAria: 'التبديل إلى اللغة الإنجليزية',
    pages: {
      home: 'الرئيسية',
      gallery: 'الصور',
      audio: 'الصوتيات',
      video: 'الفيديوهات',
    },
    homeSections: {
      menu: 'المشروبات',
      sweets: 'الحلويات',
      about: 'عن المقهى',
      contact: 'تواصل معنا',
    },
    search: {
      placeholder: 'بحث سريع...',
      ariaLabel: 'ابحث في المشروبات والحلويات',
      clearAria: 'مسح البحث',
      filteringBy: 'نتائج',
      matchSingular: 'صنف',
      matchPlural: 'أصناف',
      resetFilter: 'مسح',
      openMenuAria: 'فتح القائمة',
      closeMenuAria: 'إغلاق القائمة',
    },
    hero: {
      kicker: 'الخُمس · يومياً 08:00 ص – 11:00 م',
      title: 'أهلاً بك في مقهى القمر',
      subtitle: 'قهوة جيدة .. مزاج أفضل. مكان دافئ يلتقي فيه المذاق الأصيل بالهدوء.',
      exploreMenu: 'تصفح المنيو',
      openGalleryPage: 'معرض الصور',
      mediaStripTitle: 'صفحات الوسائط',
      galleryCardSub: '4 صيغ · JPG · PNG · GIF · SVG',
      audioCardSub: '3 صيغ · MP3 · WAV · OGG',
      videoCardSub: 'صيغتان · MP4 · WebM',
    },
    menu: {
      title: 'قائمة المشروبات',
      emptyTitle: 'لا توجد نتائج مطابقة.',
      showAll: 'عرض الكل',
      clearSearch: 'مسح البحث',
      categories: {
        All: 'الكل',
        'Hot Coffee': 'قهوة ساخنة',
        'Iced Coffee': 'قهوة مثلجة',
        'Juices & Tea': 'عصائر وشاي',
      },
    },
    sweets: {
      title: 'الحلويات والمعجنات',
      emptyTitle: 'لا توجد نتائج مطابقة.',
      showAll: 'عرض الكل',
      clearSearch: 'مسح البحث',
      categories: {
        All: 'الكل',
        Cakes: 'كيك',
        Pastries: 'معجنات',
        Specialty: 'حلويات خاصة',
      },
    },
    about: {
      title: 'عن مقهى القمر',
      story:
        'مساحة هادئة في شارع القهوة بالخُمس تقدم القهوة المختصة والمخبوزات الطازجة يومياً، ضمن تجربة ويب متعددة الوسائط.',
      textLabTitle: 'أنواع النصوص الرقمية',
      textModes: {
        plain: 'نص بسيط',
        formatted: 'نص منسّق',
        hypertext: 'نص تشعبي',
        structured: 'نص برمجي',
      },
      textFonts: {
        editorial: 'طباعي',
        modern: 'حديث',
        mono: 'أحادي',
      },
      textSizes: {
        sm: 'صغير',
        md: 'متوسط',
        lg: 'كبير',
      },
    },
    templates: {
      backToHome: 'العودة للرئيسية',
      refreshFolder: 'تحديث',
      emptySlot: 'قالب فارغ',
      sourcePublic: 'ملف محفوظ',
      sourceLocal: 'معاينة محلية',
      chooseFileBtn: 'رفع من الجهاز',
      replaceFileBtn: 'تبديل',
      removeFileBtn: 'إزالة',
      invalidExtError: (expected) => `الصيغة المطلوبة: ${expected}`,
      galleryPage: {
        title: 'معرض الصور',
        allFormats: 'الكل',
        zoomPreview: 'تكبير',
        closeLightbox: 'إغلاق',
      },
      audioPage: {
        title: 'صفحة الصوتيات',
      },
      videoPage: {
        title: 'صفحة الفيديوهات',
        speedLabel: 'السرعة',
      },
    },
    contact: {
      title: 'تواصل معنا',
      addressLabel: 'العنوان',
      addressValue: '123 شارع القهوة، الخُمس',
      phoneLabel: 'الهاتف',
      emailLabel: 'البريد',
      hoursLabel: 'الأوقات',
      hoursValue: 'يومياً · 08:00 ص – 11:00 م',
      mapTitle: 'الموقع · الخُمس',
      zoomInAria: 'تكبير الخريطة',
      zoomOutAria: 'تصغير الخريطة',
      formTitle: 'أرسل رسالة',
      nameLabel: 'الاسم',
      namePlaceholder: 'الاسم الكامل',
      emailFieldLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'name@example.com',
      topicLabel: 'الموضوع',
      topics: ['استفسار عام', 'حجز طاولة', 'ملاحظات المنيو'],
      messageLabel: 'الرسالة',
      messagePlaceholder: 'اكتب رسالتك هنا...',
      sendButton: 'إرسال',
      receivedTitle: (count) => `تم الاستلام (${count})`,
      refPrefix: 'مرجع',
    },
    footer: {
      tagline: 'قهوة جيدة .. مزاج أفضل',
      topButton: 'للأعلى',
      topAria: 'العودة للأعلى',
      copyright: (year) => `© ${year} مقهى القمر · جميع الحقوق محفوظة`,
    },
  },
  en: {
    brandName: 'Moon Café',
    tagline: 'Good Coffee .. Better Mood',
    switchLangLabel: 'العربية',
    switchLangAria: 'Switch language to Arabic',
    pages: {
      home: 'Home',
      gallery: 'Images',
      audio: 'Audio',
      video: 'Videos',
    },
    homeSections: {
      menu: 'Menu',
      sweets: 'Sweets',
      about: 'About',
      contact: 'Contact',
    },
    search: {
      placeholder: 'Quick search...',
      ariaLabel: 'Search drinks and sweets',
      clearAria: 'Clear search',
      filteringBy: 'Matches for',
      matchSingular: 'item',
      matchPlural: 'items',
      resetFilter: 'Clear',
      openMenuAria: 'Open menu',
      closeMenuAria: 'Close menu',
    },
    hero: {
      kicker: 'Khoms · Daily 08:00 – 23:00',
      title: 'Welcome to Moon Café',
      subtitle: 'Good Coffee .. Better Mood. A warm sanctuary where craft espresso meets calm.',
      exploreMenu: 'Explore Menu',
      openGalleryPage: 'Images Gallery',
      mediaStripTitle: 'Media Pages',
      galleryCardSub: '4 Formats · JPG · PNG · GIF · SVG',
      audioCardSub: '3 Formats · MP3 · WAV · OGG',
      videoCardSub: '2 Formats · MP4 · WebM',
    },
    menu: {
      title: 'Drinks Menu',
      emptyTitle: 'No matching drinks.',
      showAll: 'Show All',
      clearSearch: 'Clear Search',
      categories: {
        All: 'All',
        'Hot Coffee': 'Hot Coffee',
        'Iced Coffee': 'Iced Coffee',
        'Juices & Tea': 'Juices & Tea',
      },
    },
    sweets: {
      title: 'Sweets & Pastries',
      emptyTitle: 'No matching sweets.',
      showAll: 'Show All',
      clearSearch: 'Clear Search',
      categories: {
        All: 'All',
        Cakes: 'Cakes',
        Pastries: 'Pastries',
        Specialty: 'Specialty',
      },
    },
    about: {
      title: 'About Moon Café',
      story:
        'A calm corner on Coffee Street in Khoms serving specialty roasts and morning pastries, crafted as a refined multimedia experience.',
      textLabTitle: 'Digital Text Formats',
      textModes: {
        plain: 'Plain',
        formatted: 'Formatted',
        hypertext: 'Hypertext',
        structured: 'Code',
      },
      textFonts: {
        editorial: 'Serif',
        modern: 'Sans',
        mono: 'Mono',
      },
      textSizes: {
        sm: 'S',
        md: 'M',
        lg: 'L',
      },
    },
    templates: {
      backToHome: 'Home',
      refreshFolder: 'Refresh',
      emptySlot: 'Empty Slot',
      sourcePublic: 'Saved Media',
      sourceLocal: 'Local Preview',
      chooseFileBtn: 'Upload File',
      replaceFileBtn: 'Replace',
      removeFileBtn: 'Remove',
      invalidExtError: (expected) => `Allowed: ${expected}`,
      galleryPage: {
        title: 'Images Gallery',
        allFormats: 'All',
        zoomPreview: 'Zoom',
        closeLightbox: 'Close',
      },
      audioPage: {
        title: 'Audio Studio',
      },
      videoPage: {
        title: 'Video Studio',
        speedLabel: 'Speed',
      },
    },
    contact: {
      title: 'Contact Us',
      addressLabel: 'Address',
      addressValue: '123 Coffee Street, Khoms',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      hoursLabel: 'Hours',
      hoursValue: 'Daily · 08:00 AM – 11:00 PM',
      mapTitle: 'Location · Khoms',
      zoomInAria: 'Zoom in map',
      zoomOutAria: 'Zoom out map',
      formTitle: 'Send a Note',
      nameLabel: 'Name',
      namePlaceholder: 'Full name',
      emailFieldLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      topicLabel: 'Topic',
      topics: ['General Inquiry', 'Table Booking', 'Menu Feedback'],
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message...',
      sendButton: 'Send',
      receivedTitle: (count) => `Received (${count})`,
      refPrefix: 'Ref',
    },
    footer: {
      tagline: 'Good Coffee .. Better Mood',
      topButton: 'Top',
      topAria: 'Scroll to top',
      copyright: (year) => `© ${year} Moon Café · All rights reserved`,
    },
  },
};
