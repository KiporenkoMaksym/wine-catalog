import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'uk' | 'en';

const translations = {
  uk: {
    // Header & Navigation
    brandName: 'ВИННА БІБЛІОТЕКА',
    brandTagline: 'ПЕРСОНАЛЬНИЙ СОМЕЛЬЄ',
    navHome: 'Головна',
    navSommelier: 'Віртуальний сомельє',
    navCatalog: 'Каталог',
    navAbout: 'Про нас',
    navContacts: 'Контакти',
    searchPlaceholder: 'Назва, країна...',
    cart: 'Кошик',
    cartOrder: 'Кошик замовлення',
    addToCart: 'У кошик',
    addedToCart: 'Додано до кошика',
    checkout: 'Оформити',
    catalogAll: 'Усі вина',
    catalogRed: 'Червоні вина',
    catalogWhite: 'Білі вина',
    catalogRose: 'Рожеві вина',
    catalogSparkling: 'Ігристі та шампанське',

    // HomePage - Hero
    heroEyebrow: 'ІНТЕЛЕКТУАЛЬНИЙ ПІДБІР ВИНА',
    heroTitle: 'Мистецтво вибору ідеального вина для кожної миті',
    heroSubtitle:
      'Не витрачайте час на складні етикетки. Дайте відповідь на 3 прості запитання віртуального сомельє або досліджуйте авторську колекцію найкращих виноробень світу.',
    heroCtaPrimary: 'Підібрати вино',
    heroCtaSecondary: 'Перейти до каталогу',
    heroImgAlt: 'Колекція вин',

    // HomePage - Promo Cards
    promoSommelierTitle: 'Вибір тижня від сомельє',
    promoSommelierDesc: 'Топ-позиції для особливих подій',
    promoGiftTitle: 'Подарункові релізи',
    promoGiftDesc: 'Безпрограшні вина у преміальному оформленні',
    promoDeliveryTitle: 'Безкоштовна доставка',
    promoDeliveryDesc: 'У термобоксах при замовленні від 2500 ₴',

    // HomePage - Sommelier Section
    sommelierHeading: 'Ваш персональний віртуальний сомельє',
    sommelierSubheading:
      'Оберіть нагоду, настрій та комфортний бюджет — ми миттєво підберемо найкращі варіанти',

    // HomePage - Bestsellers
    bestsellersHeading: 'Вибір сомельє',
    bestsellersSubheading: 'Вина, які радимо спробувати',
    bestsellersAllBtn: 'Увесь каталог',

    // HomePage - About
    aboutLabel: 'ПРО ВИННУ БІБЛІОТЕКУ',
    aboutTitle: 'Більше ніж просто винний маркет',
    aboutText:
      'Ми створили «Винну Бібліотеку», щоб прибрати барʼєр між складною винною термінологією та живими емоціями. Кожна пляшка в нашому каталозі проходить сліпу дегустацію професійних сомельє та зберігається у винних кімнатах із суворим контролем температури й вологості.',
    statPositions: 'унікальних позицій у колекції',
    statRegions: 'виноробних регіонів світу',
    statAccuracy: 'точність рекомендацій сомельє',
    
    // SommelierQuiz 
    quizStepOf: 'Крок {step} з 3',
    quizStep1Title: 'Оберіть нагоду',
    quizStep2Title: 'Який настрій хочете створити?',
    quizStep3Title: 'Комфортний бюджет',
    occasionGift: 'Подарунок',
    occasionDinner: 'Вечеря',
    occasionHoliday: 'Свято',
    occasionSelf: 'Для себе',
    moodFestive: 'Святковий',
    moodCozy: 'Затишний',
    moodRomantic: 'Романтичний',
    moodEnergetic: 'Енергійний',
    budgetBelowAvg: 'Нижче середньої',
    budgetBelowAvgHint: 'До 600 ₴',
    budgetAvg: 'Середній',
    budgetAvgHint: '600 – 1000 ₴',
    budgetPremium: 'Преміум',
    budgetPremiumHint: 'Від 1000 ₴',
    quizBack: 'Назад',
    quizNext: 'Далі',
    quizShowAll: 'Показати всі підходящі вина',
    quizResultsHeading: 'Рекомендації на основі ваших відповідей',
    quizLoading: 'Підбираємо найкращі позиції...',
    quizEmpty: 'За цими критеріями збігів не знайдено. Спробуйте змінити бюджет або настрій.',
    quizBadge: 'Віртуальний сомельє рекомендує',

    // Footer
    footerDesc:
      'Персональний гід у світі авторських вин. Допомагаємо обрати ідеальну пляшку для події, вечері або подарунка без зайвої складності.',
    footerTelegram: 'Telegram сомельє',
    footerNavHeading: 'Навігація',
    footerCatalogLink: 'Каталог вин',
    footerContactsHeading: 'Контакти та дегустації',
    footerAddress: 'м. Чортків, вул. Січинського',
    footerSchedule: 'Щодня: 11:00 – 22:00',
    footerCopyright: '© {year} Винна Бібліотека. Усі права захищено.',
    footerDisclaimer: 'Надмірне споживання алкоголю шкідливе для вашого здоров’я (18+).',
    
    // CatalogPage
    catalogHeading: 'Каталог вин',
    catalogFound: 'Знайдено позицій: {count}',
    catalogSearchPlaceholder: 'Пошук за назвою або країною...',
    sortPriceAsc: 'Від дешевших до дорожчих',
    sortPriceDesc: 'Від дорожчих до дешевших',
    filterTypeAll: 'Усі типи вин',
    typeRed: 'Червоне',
    typeWhite: 'Біле',
    typeRose: 'Рожеве',
    typeSparkling: 'Ігристе',
    filterOccasionAll: 'Будь-яка нагода',
    filterMoodAll: 'Будь-який настрій',
    filterBudgetAll: 'Будь-який бюджет',
    resetFilters: 'Скинути фільтри',
    catalogLoading: 'Завантаження каталогу...',
    catalogEmptyTitle: 'За вашим запитом вин не знайдено',
    catalogEmptySubtitle: 'Спробуйте змінити параметри підбору або скинути фільтри.',
    catalogShowAllBtn: 'Показати всі вина',

    // CartPage
    cartHeading: 'Кошик',
    cartEmptyTitle: 'Ваш кошик порожній',
    cartEmptySubtitle: 'Скористайтеся віртуальним сомельє або оберіть вино у каталозі.',
    cartBackToCatalog: 'Повернутися до каталогу',
    cartOrderSuccessTitle: 'Замовлення #{id} оформлено!',
    cartOrderSuccessText:
      'Дякуємо! Наш менеджер звʼяжеться з вами найближчим часом для підтвердження доставки.',
    cartPerUnit: 'шт.',
    cartRemoveLabel: 'Видалити',
    checkoutHeading: 'Оформлення замовлення',
    checkoutNameLabel: 'Імʼя та прізвище *',
    checkoutNamePlaceholder: 'Олена Коваленко',
    checkoutPhoneLabel: 'Телефон *',
    checkoutAddressLabel: 'Місто та відділення Нової Пошти *',
    checkoutAddressPlaceholder: 'Київ, відділення №12',
    checkoutCommentLabel: 'Коментар до замовлення',
    checkoutCommentPlaceholder: 'Наприклад: подарункове пакування',
    checkoutTotalLabel: 'До сплати:',
    checkoutSubmitting: 'Оформлюємо...',
    checkoutSubmitBtn: 'Підтвердити замовлення',

    // WineDetailsPage
    wineDetailsError: 'Вино не знайдено або сталася помилка завантаження.',
    wineDetailsNotFound: 'Позицію не знайдено',
    wineDetailsLoading: 'Завантаження інформації про вино...',
    wineDetailsBack: 'Назад до каталогу',
    wineDetailsReviews: '{count} відгуків',
    wineDetailsWinery: 'Виноробня:',
    wineDetailsSommelierTitle: 'Коментар віртуального сомельє',
    wineDetailsSpecType: 'Тип:',
    wineDetailsSpecSweetness: 'Солодкість:',
    wineDetailsSpecAbv: 'Міцність:',
    wineDetailsSpecVolume: 'Обʼєм:',
    wineDetailsVolumeUnit: 'мл',
    wineDetailsPairingTitle: 'Гастрономічні поєднання',
    wineDetailsPriceLabel: 'Ціна за пляшку',
    wineDetailsAddBtn: 'Додати у кошик',

    // AgeGateModal
    ageGateTitle: 'Підтвердіть ваш вік',
    ageGateText:
      'Інформація на сайті призначена виключно для повнолітніх осіб. Будь ласка, підтвердіть, що вам уже виповнилося 18 років.',
    ageGateConfirmBtn: 'Так, мені вже є 18',
    ageGateDenyBtn: 'Ні, мені менше 18',
    ageGateDeniedTitle: 'Доступ обмежено',
    ageGateDeniedText:
      'Вибачте, перегляд каталогу та замовлення алкогольної продукції дозволені лише особам, які досягли 18-річного віку.',
    ageGateBackBtn: 'Повернутися назад',
    
    // Cart Upsell & Shipping Progress
    freeShippingRemaining: 'Додайте товарів ще на {amount} ₴ — і доставка буде безкоштовною',
    freeShippingUnlocked: 'Вітаємо! Вам доступна безкоштовна доставка Новою Поштою',
    giftWrapTitle: 'Подарункове пакування',
    giftWrapNone: 'Без додаткового пакування',
    giftWrapKraft: 'Крафтова коробка зі стрічкою (+120 ₴)',
    giftWrapWood: 'Деревʼяний пенал сомельє (+290 ₴)',
    checkoutSubtotalLabel: 'Товари:',
    checkoutGiftWrapSummary: 'Пакування:',
    checkoutDeliveryLabel: 'Доставка:',
    checkoutDeliveryFree: 'Безкоштовно',
    checkoutDeliveryTariff: 'За тарифами перевізника',

    // Wine Sets
    setsTitle: 'Дегустаційні сети сомельє',
    setsSubtitle: 'Готові добірки зі знижкою 15% для вечора або подарунка',
    setsBadge: 'Вигода -{discount}%',
    setsAddBtn: 'Додати сет у кошик',

    // About Section Enrichment
    aboutPillar1Title: 'Прямий відбір із виноробень',
    aboutPillar1Desc: 'Співпрацюємо з сімейними господарствами Європи та Нового Світу без зайвих посередників.',
    aboutPillar2Title: 'Правильне зберігання',
    aboutPillar2Desc: 'Підтримуємо стабільну температуру 12–14°C та вологість, щоб кожна пляшка зберегла характер.',
    aboutPillar3Title: 'Без винного снобізму',
    aboutPillar3Desc: 'Допомагаємо обрати вино під ваш настрій і страву простою мовою, а не складними термінами.',
    aboutQuote: '«Найкраще вино — не найдорожче на полиці, а те, яке ідеально пасує до вашого вечора та компанії.»',
    aboutCtaCatalog: 'Переглянути всю колекцію',
    aboutCtaSommelier: 'Підібрати із сомельє',
  },
  en: {
    // Header & Navigation
    brandName: 'WINE LIBRARY',
    brandTagline: 'PERSONAL SOMMELIER',
    navHome: 'Home',
    navSommelier: 'Virtual Sommelier',
    navCatalog: 'Catalog',
    navAbout: 'About Us',
    navContacts: 'Contacts',
    searchPlaceholder: 'Name, country...',
    cart: 'Cart',
    cartOrder: 'Shopping Cart',
    addToCart: 'Add to Cart',
    addedToCart: 'Added to cart',
    checkout: 'Checkout',
    catalogAll: 'All Wines',
    catalogRed: 'Red Wines',
    catalogWhite: 'White Wines',
    catalogRose: 'Rosé Wines',
    catalogSparkling: 'Sparkling & Champagne',

    // HomePage - Hero
    heroEyebrow: 'INTELLIGENT WINE SELECTION',
    heroTitle: 'The art of choosing the perfect wine for every moment',
    heroSubtitle:
      'Stop guessing over complex labels. Answer 3 simple questions from our virtual sommelier or explore our curated collection from the world’s finest wineries.',
    heroCtaPrimary: 'Find Your Wine',
    heroCtaSecondary: 'Browse Catalog',
    heroImgAlt: 'Wine collection',

    // HomePage - Promo Cards
    promoSommelierTitle: 'Sommelier’s Pick of the Week',
    promoSommelierDesc: 'Top-rated bottles for special occasions',
    promoGiftTitle: 'Gift Releases',
    promoGiftDesc: 'Foolproof wines in premium packaging',
    promoDeliveryTitle: 'Free Delivery',
    promoDeliveryDesc: 'In thermal boxes on orders over 2500 ₴',

    // HomePage - Sommelier Section
    sommelierHeading: 'Your Personal Virtual Sommelier',
    sommelierSubheading:
      'Select the occasion, mood, and comfortable budget — we will instantly match the best options',

    // HomePage - Bestsellers
    bestsellersHeading: "Sommelier's Choice",
    bestsellersSubheading: 'Bottles we recommend trying',
    bestsellersAllBtn: 'Full Catalog',

    // HomePage - About
    aboutLabel: 'ABOUT WINE LIBRARY',
    aboutTitle: 'More than just a wine market',
    aboutText:
      'We created Wine Library to remove the barrier between complex wine terminology and genuine emotion. Every bottle in our catalog passes a blind tasting by professional sommeliers and is stored in climate-controlled wine rooms.',
    statPositions: 'unique bottles in our collection',
    statRegions: 'wine regions of the world',
    statAccuracy: 'sommelier match accuracy',

    // SommelierQuiz 
    quizStepOf: 'Step {step} of 3',
    quizStep1Title: 'Choose the occasion',
    quizStep2Title: 'What mood do you want to create?',
    quizStep3Title: 'Comfortable budget',
    occasionGift: 'Gift',
    occasionDinner: 'Dinner',
    occasionHoliday: 'Celebration',
    occasionSelf: 'For Myself',
    moodFestive: 'Festive',
    moodCozy: 'Cozy',
    moodRomantic: 'Romantic',
    moodEnergetic: 'Energetic',
    budgetBelowAvg: 'Below Average',
    budgetBelowAvgHint: 'Up to 600 ₴',
    budgetAvg: 'Medium',
    budgetAvgHint: '600 – 1000 ₴',
    budgetPremium: 'Premium',
    budgetPremiumHint: 'From 1000 ₴',
    quizBack: 'Back',
    quizNext: 'Next',
    quizShowAll: 'Show all matching wines',
    quizResultsHeading: 'Recommendations based on your answers',
    quizLoading: 'Finding the best matches...',
    quizEmpty: 'No matches found for these criteria. Try adjusting your budget or mood.',
    quizBadge: 'Virtual Sommelier Recommends',

    // Footer
    footerDesc:
      'Your personal guide to the world of boutique wines. Helping you choose the ideal bottle for an occasion, dinner, or gift without unnecessary complexity.',
    footerTelegram: 'Sommelier Telegram',
    footerNavHeading: 'Navigation',
    footerCatalogLink: 'Wine Catalog',
    footerContactsHeading: 'Contacts & Tastings',
    footerAddress: 'Chortkiv, Sichynskoho St.',
    footerSchedule: 'Daily: 11:00 AM – 10:00 PM',
    footerCopyright: '© {year} Wine Library. All rights reserved.',
    footerDisclaimer: 'Excessive alcohol consumption is harmful to your health (18+).',

    // CatalogPage
    catalogHeading: 'Wine Catalog',
    catalogFound: 'Wines found: {count}',
    catalogSearchPlaceholder: 'Search by name or country...',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    filterTypeAll: 'All Wine Types',
    typeRed: 'Red',
    typeWhite: 'White',
    typeRose: 'Rosé',
    typeSparkling: 'Sparkling',
    filterOccasionAll: 'Any Occasion',
    filterMoodAll: 'Any Mood',
    filterBudgetAll: 'Any Budget',
    resetFilters: 'Reset Filters',
    catalogLoading: 'Loading catalog...',
    catalogEmptyTitle: 'No wines found matching your criteria',
    catalogEmptySubtitle: 'Try adjusting your filter parameters or resetting filters.',
    catalogShowAllBtn: 'Show All Wines',

    // CartPage
    cartHeading: 'Shopping Cart',
    cartEmptyTitle: 'Your cart is empty',
    cartEmptySubtitle: 'Use our virtual sommelier or choose a wine from the catalog.',
    cartBackToCatalog: 'Back to Catalog',
    cartOrderSuccessTitle: 'Order #{id} has been placed!',
    cartOrderSuccessText:
      'Thank you! Our manager will contact you shortly to confirm delivery details.',
    cartPerUnit: 'pc.',
    cartRemoveLabel: 'Remove',
    checkoutHeading: 'Order Checkout',
    checkoutNameLabel: 'Full Name *',
    checkoutNamePlaceholder: 'Olena Kovalenko',
    checkoutPhoneLabel: 'Phone *',
    checkoutAddressLabel: 'City & Nova Poshta Branch *',
    checkoutAddressPlaceholder: 'Kyiv, Branch #12',
    checkoutCommentLabel: 'Order Comment',
    checkoutCommentPlaceholder: 'E.g., gift wrapping',
    checkoutTotalLabel: 'Total to pay:',
    checkoutSubmitting: 'Placing order...',
    checkoutSubmitBtn: 'Confirm Order',

    // WineDetailsPage
    wineDetailsError: 'Wine not found or failed to load.',
    wineDetailsNotFound: 'Item not found',
    wineDetailsLoading: 'Loading wine details...',
    wineDetailsBack: 'Back to Catalog',
    wineDetailsReviews: '{count} reviews',
    wineDetailsWinery: 'Winery:',
    wineDetailsSommelierTitle: 'Virtual Sommelier Note',
    wineDetailsSpecType: 'Type:',
    wineDetailsSpecSweetness: 'Sweetness:',
    wineDetailsSpecAbv: 'ABV:',
    wineDetailsSpecVolume: 'Volume:',
    wineDetailsVolumeUnit: 'ml',
    wineDetailsPairingTitle: 'Food Pairing',
    wineDetailsPriceLabel: 'Price per bottle',
    wineDetailsAddBtn: 'Add to Cart',

    // AgeGateModal
    ageGateTitle: 'Confirm Your Age',
    ageGateText:
      'The information on this website is intended exclusively for adults of legal drinking age. Please confirm that you are 18 years or older.',
    ageGateConfirmBtn: 'Yes, I am 18 or older',
    ageGateDenyBtn: 'No, I am under 18',
    ageGateDeniedTitle: 'Access Restricted',
    ageGateDeniedText:
      'Sorry, browsing the catalog and ordering alcoholic beverages is permitted only for individuals aged 18 and older.',
    ageGateBackBtn: 'Go Back',

    // Cart Upsell & Shipping Progress
    freeShippingRemaining: 'Add {amount} ₴ more to unlock free delivery',
    freeShippingUnlocked: 'Congratulations! You unlocked free Nova Poshta delivery',
    giftWrapTitle: 'Gift Packaging',
    giftWrapNone: 'No extra packaging',
    giftWrapKraft: 'Craft Gift Box with Ribbon (+120 ₴)',
    giftWrapWood: 'Sommelier Wooden Case (+290 ₴)',
    checkoutSubtotalLabel: 'Items:',
    checkoutGiftWrapSummary: 'Packaging:',
    checkoutDeliveryLabel: 'Delivery:',
    checkoutDeliveryFree: 'Free',
    checkoutDeliveryTariff: 'Carrier rates apply',

    // Wine Sets
    setsTitle: 'Sommelier Tasting Sets',
    setsSubtitle: 'Curated collections with 15% off for an evening or a gift',
    setsBadge: 'Save {discount}%',
    setsAddBtn: 'Add Set to Cart',

    // About Section Enrichment
    aboutPillar1Title: 'Direct Winery Sourcing',
    aboutPillar1Desc: 'We partner directly with family-owned estates across Europe and the New World.',
    aboutPillar2Title: 'Cellar-Grade Storage',
    aboutPillar2Desc: 'Controlled 12–14°C temperature and humidity preserve the authentic character of every bottle.',
    aboutPillar3Title: 'Zero Wine Snobbery',
    aboutPillar3Desc: 'We help match bottles to your mood and dinner in plain language, without intimidating jargon.',
    aboutQuote: '“The best wine isn’t the most expensive one on the shelf — it’s the one that fits your evening and company.”',
    aboutCtaCatalog: 'Explore Full Collection',
    aboutCtaSommelier: 'Match with Sommelier',
  },
} as const;

export type TranslationKey = keyof typeof translations.uk;

interface LanguageContextValue {
  lang: Language;
  toggleLang: () => void;
  setLang: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('wine_library_lang');
    return saved === 'en' ? 'en' : 'uk';
  });

  useEffect(() => {
    localStorage.setItem('wine_library_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => {
    setLangState((prev) => (prev === 'uk' ? 'en' : 'uk'));
  };

  const t = (key: TranslationKey): string => translations[lang][key];

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, setLang: setLangState, t }}>
      {children}
    </LanguageContext.Provider>
  );
};