import type { Locale } from '../utils/paths';

export interface SiteCopy {
  metadata: {
    homeTitle: string;
    homeDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    shopTitle: string;
    shopDescription: string;
    shopArchiveTitle: string;
    shopArchiveDescription: string;
    toolsTitle: string;
    toolsDescription: string;
  };
  accessibility: {
    skipToContent: string;
    goToShop: string;
    backToTop: string;
    toggleNav: string;
    primaryNav: string;
    languageSelection: string;
    brandHome: string;
    openCart: string;
    openShop: string;
    socialLinks: string;
    scrollToAbout: string;
  };
  brand: {
    english: string;
    traditionalChinese: string;
  };
  navigation: {
    home: string;
    about: string;
    shopping: string;
    contacts: string;
    tools: string;
    newBadge: string;
    apps: string;
    comingSoon: string;
    comingSoonTitle: string;
  };
  hero: {
    traditionalChinese: string;
    titleFirst: string;
    titleSecond: string;
    note: string;
    since: string;
    image: string;
    imageAlt: string;
    loadingLabel: string;
    loadingHint: string;
    fallbackLabel: string;
    fallbackHint: string;
  };
  homeAbout: {
    heading: string;
    traditionalChinese: readonly string[];
    teamPhotoAlt: string;
    teamPhotoLabel: string;
  };
  members: {
    heading: string;
    aboutPageHeading: string;
    portraitAlt: string;
    socialProfilesAria: string;
    onPlatformAria: string;
    hint: string;
  };
  journey: {
    pageHeading: string;
    heading: string;
    yearTrail: string;
    timelineAria: string;
    controlsAria: string;
    scrollPrevAria: string;
    scrollNextAria: string;
    overseasAria: string;
    nice2MapAria: string;
    pickUpChekiAria: string;
    chekiFallbackAlt: string;
    chekiPutDownCaption: string;
    chekiViewerAria: string;
    chekiCloseAria: string;
    chekiViewerHint: string;
    countdown: {
      dateTba: string;
      statusLive: string;
      statusPrevious: string;
      statusPast: string;
      statusNext: string;
      statusUpcoming: string;
      prefixRemaining: string;
      unitToday: string;
      unitDate: string;
      unitDaySingular: string;
      unitDayPlural: string;
      unitLive: string;
      kickerNext: string;
      kickerLive: string;
      fallbackEventName: string;
      srLive: string;
      srToday: string;
      srDays: string;
      srTba: string;
      srTbaFallback: string;
    };
  };
  catalogue: {
    kicker: string;
    heading: string;
    body: string;
    productAlt: string;
    productLabel: string;
    productHint: string;
    titlePending: string;
    pricePending: string;
    placeholderAria: string;
    placeholderTitle: string;
    placeholderBody: string;
  };
  shop: {
    pageHeading: string;
    sectionAria: string;
    filtersAria: string;
    regionCaption: string;
    regionGroupAria: string;
    hkLabel: string;
    twLabel: string;
    twNoticeBefore: string;
    twNoticeAfter: string;
    filterByTheme: string;
    filterByCreator: string;
    searchLabel: string;
    searchAllPlaceholder: string;
    searchFilterPlaceholder: string;
    statusLoading: string;
    statusSearching: string;
    statusPreparing: string;
    statusEmpty: string;
    statusLoadingMore: string;
    retry: string;
    loadMore: string;
    imagePending: string;
    soldOut: string;
    viewDetails: string;
    closeProductAria: string;
    productTagsAria: string;
    variantLabel: string;
    quantityLabel: string;
    addingToCart: string;
    addToCart: string;
    cartTitle: string;
    closeCartAria: string;
    emptyCart: string;
    remove: string;
    subtotal: string;
    checkout: string;
    configWarningTitle: string;
    configWarningBody: string;
    errorNotConfigured: string;
    errorLoadFailed: string;
    errorReloadPage: string;
    noscript: string;
    errorCartMarketReset: string;
    errorCartMarketSwitch: string;
    errorCartAdd: string;
    errorCartUpdate: string;
  };
  contact: {
    heading: string;
    body: string;
    followLabel: string;
    emailLabel: string;
    email: string;
    emailUrl: string;
    artAlt: string;
    artLabel: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    intro: string;
    storyKicker: string;
    storyHeading: string;
    storyLead: string;
    storyBody: readonly string[];
    traditionalChinese: string;
  };
  cta: {
    kicker: string;
    heading: string;
    body: string;
    label: string;
  };
  footer: {
    socialLabel: string;
    contactLabel: string;
    message: string;
    copyrightSuffix: string;
  };
}

export const siteCopyByLocale: Record<Locale, SiteCopy> = {
  zh: {
    metadata: {
      homeTitle: 'Masta Dan — Creative Team',
      homeDescription:
        'Masta Dan — a Hong Kong creative team making original characters, stories and joyful things.',
      aboutTitle: 'About us — Masta Dan',
      aboutDescription: 'Meet Masta Dan, an eight-person creative team from Hong Kong.',
      shopTitle: 'Shopping · Masta Dan',
      shopDescription: 'Shop Masta Dan goods.',
      shopArchiveTitle: 'Shopping Buy Button Archive · Masta Dan',
      shopArchiveDescription: 'Archived Shopify Buy Button shopping page.',
      toolsTitle: '創作工具 · Masta Dan',
      toolsDescription: 'Masta Dan 免費線上同人擺攤 3D 模擬器與壓克力周邊打樣預覽工具。',
    },
    accessibility: {
      skipToContent: 'Skip to content',
      goToShop: 'Go to shopping page',
      backToTop: 'Back to top',
      toggleNav: 'Toggle navigation',
      primaryNav: 'Primary navigation',
      languageSelection: 'Language selection',
      brandHome: 'Masta Dan home',
      openCart: 'Open shopping cart',
      openShop: 'Open shopping page',
      socialLinks: 'Social media links',
      scrollToAbout: 'Scroll to About us',
    },
    brand: {
      english: 'Masta Dan',
      traditionalChinese: '[TC copy pending]',
    },
    navigation: {
      home: 'Home',
      about: 'About us',
      shopping: 'Shopping',
      contacts: 'Contacts',
      tools: 'Tools',
      newBadge: 'NEW',
      apps: 'Apps',
      comingSoon: 'Soon',
      comingSoonTitle: 'Coming soon',
    },
    hero: {
      traditionalChinese: '[TC copy pending]',
      titleFirst: 'MASTA',
      titleSecond: 'DAN',
      note: 'Catching up (progress)…',
      since: 'Since 2025',
      image: 'assets/images/hero/home-hero.png',
      imageAlt: 'The Masta Dan character team',
      loadingLabel: 'Hero layer assets loading',
      loadingHint: 'Place transparent PNGs in public/assets/images/hero/layers/',
      fallbackLabel: 'Homepage hero / banner image',
      fallbackHint: 'Place at public/assets/images/hero/home-hero.png',
    },
    homeAbout: {
      heading: 'About us',
      traditionalChinese: [
        '「大家好！我哋係2025年正式成立嘅「大師團進度討伐組」，有8位成員。上年大家亦參展過 CP、RG 等同人活動，留下咗好多成果同回憶！今年，我哋決定拓展創作範圍，推出更多新嘅同人本同商品。快啲嚟睇下我哋嘅IG，追蹤我哋最新嘅動向！',
        '我哋會持續更新新內容，包括創作過程、活動花絮同限定商品預告！好多謝大家一直以嚟嘅支持同鼓勵，令我哋可以繼續創作更多充滿驚喜嘅作品。希望大家繼續陪住我哋，一齊創造更多美好回憶！」',
      ],
      teamPhotoAlt: 'Masta Dan team members together at an event',
      teamPhotoLabel: 'Team photograph',
    },
    members: {
      heading: 'Members',
      aboutPageHeading: 'MEMBERS',
      portraitAlt: 'Portrait of {name}',
      socialProfilesAria: '{name} social profiles',
      onPlatformAria: '{name} on {platform}',
      hint: 'Member image · square PNG',
    },
    journey: {
      pageHeading: 'MASTA DAN',
      heading: 'OUR JOURNEY',
      yearTrail: '活動足跡',
      timelineAria: 'Masta Dan 2026 event timeline',
      controlsAria: 'Timeline controls',
      scrollPrevAria: 'Scroll to earlier events',
      scrollNextAria: 'Scroll to later events',
      overseasAria: '香港以外場次',
      nice2MapAria: 'Open the NiCE2 booth map for L47-48',
      pickUpChekiAria: 'Pick up {name} event photo',
      chekiFallbackAlt: '{name} event photo',
      chekiPutDownCaption: 'Click again or press Escape to put the photo down.',
      chekiViewerAria: 'Event photo viewer',
      chekiCloseAria: 'Put photo down',
      chekiViewerHint: 'MOVE TO TILT · CLICK OUTSIDE TO CLOSE',
      countdown: {
        dateTba: '日期待定',
        statusLive: '進行中',
        statusPrevious: '上個場次',
        statusPast: '過去場次',
        statusNext: '下個場次',
        statusUpcoming: '未來場次',
        prefixRemaining: '剩餘',
        unitToday: '今天',
        unitDate: '日期',
        unitDaySingular: '天',
        unitDayPlural: '天',
        unitLive: '進行中',
        kickerNext: '下一站',
        kickerLive: '現正舉行',
        fallbackEventName: '下一個場次',
        srLive: '{name} 現正舉行',
        srToday: '{name} 今天開始',
        srDays: '距離 {name} 尚餘 {days} 天',
        srTba: '{name} 日期待定',
        srTbaFallback: 'Next event date to be announced',
      },
    },
    catalogue: {
      kicker: 'Future shop',
      heading: 'Catalogue preview',
      body:
        'This section reserves the product-card rhythm for the Shopify phase. Products, prices and checkout are intentionally not live yet.',
      productAlt: 'Future product {number}',
      productLabel: 'Product {number}',
      productHint: 'Product image · 4:5 WebP',
      titlePending: 'Product title pending',
      pricePending: 'Price pending',
      placeholderAria: 'Future Shopify integration',
      placeholderTitle: 'Shopify Buy Button reserved',
      placeholderBody: 'Products, cart state and hosted checkout will mount here during the commerce phase.',
    },
    shop: {
      pageHeading: 'SHOPPING',
      sectionAria: 'Storefront API shopping products',
      filtersAria: 'Shop filters',
      regionCaption: '地區',
      regionGroupAria: '選擇地區及貨幣',
      hkLabel: '香港',
      twLabel: '台灣',
      twNoticeBefore: '注意：臺幣價目表目前只供用作參考。香港地區用家請選擇',
      twNoticeAfter: '。',
      filterByTheme: '作品分類',
      filterByCreator: '創作者分類',
      searchLabel: '搜尋商品',
      searchAllPlaceholder: '搜尋全部商品',
      searchFilterPlaceholder: '搜尋 {filter}',
      statusLoading: '商品載入中…',
      statusSearching: '搜尋中…',
      statusPreparing: '準備中...',
      statusEmpty: '沒有找到商品',
      statusLoadingMore: '載入中…',
      retry: '重試',
      loadMore: '載入更多',
      imagePending: 'Image pending',
      soldOut: '暫時售罄',
      viewDetails: '查看詳情',
      closeProductAria: 'Close product detail',
      productTagsAria: 'Product tags',
      variantLabel: '款式',
      quantityLabel: '數量',
      addingToCart: '加入中…',
      addToCart: '加入購物車',
      cartTitle: '購物車',
      closeCartAria: 'Close cart',
      emptyCart: '購物車暫時是空的。',
      remove: '移除',
      subtotal: '小計',
      checkout: '結帳',
      configWarningTitle: 'Storefront API 尚未設定',
      configWarningBody: '請在本機 `.env` 或 GitHub Variables 加入 PUBLIC_SHOPIFY_STOREFRONT_TOKEN。',
      errorNotConfigured: 'Storefront API 尚未設定。請先加入 PUBLIC_SHOPIFY_STOREFRONT_TOKEN。',
      errorLoadFailed: '商品未能載入，請稍後再試。',
      errorReloadPage: '商品未能載入，請重新整理頁面。',
      noscript: '請啟用 JavaScript 以查看商品及結帳。',
      errorCartMarketReset: '原有購物車未能切換至目前地區，請重新加入商品。',
      errorCartMarketSwitch: '購物車未能切換地區，請稍後再試。',
      errorCartAdd: '未能加入購物車，請稍後再試。',
      errorCartUpdate: '購物車未能更新，請稍後再試。',
    },
    contact: {
      heading: 'Contacts',
      body: '追蹤我哋！睇下我哋下一站會去邊，仲有新品進度同最新消息 (｡•̀ᴗ-)✧',
      followLabel: 'Follow us',
      emailLabel: 'Email us',
      email: 'masterdlnm2025@gmail.com',
      emailUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=masterdlnm2025%40gmail.com',
      artAlt: 'Masta Dan contact illustration',
      artLabel: 'Contact illustration or social feed',
    },
    about: {
      eyebrow: 'Our small but mighty party',
      heading: 'About Masta Dan',
      intro: 'Eight makers. Many characters. One shared determination to turn delightful ideas into real things.',
      storyKicker: 'Our story',
      storyHeading: 'A creative group in progress',
      storyLead:
        'Masta Dan began in 2025 as a team of creators with different disciplines and one shared world of ideas.',
      storyBody: [
        'This space is ready for the group’s final bilingual introduction. It can hold the origin story, event experience, creative philosophy and a link to the team Instagram without changing the layout.',
        'As the project grows, this page will remain the human side of the site: who makes the work, why it exists and what everyone brings to the party.',
      ],
      traditionalChinese: '[TC copy pending]',
    },
    cta: {
      kicker: 'Still curious?',
      heading: 'Come catch up with us.',
      body: 'New work, event notes and shop updates will appear here as the project develops.',
      label: 'Find us online',
    },
    footer: {
      socialLabel: 'Our social media',
      contactLabel: 'Contact us',
      message: 'Thank you for watching',
      copyrightSuffix: 'Masta Dan. Work in progress, happily.',
    },
  },
  en: {
    metadata: {
      homeTitle: 'Masta Dan — Creative Team',
      homeDescription:
        'Masta Dan — a Hong Kong indie creative crew making doujin works, original merch, characters and joyful things.',
      aboutTitle: 'About Us — Masta Dan',
      aboutDescription: 'Meet Masta Dan, a Hong Kong creative party raiding deadlines and tabling across Asia.',
      shopTitle: 'Shopping · Masta Dan',
      shopDescription: 'Shop Masta Dan zines, charms, stands and fanworks.',
      shopArchiveTitle: 'Shopping Buy Button Archive · Masta Dan',
      shopArchiveDescription: 'Archived Shopify Buy Button shopping page.',
      toolsTitle: 'Tools · Masta Dan',
      toolsDescription: 'Free 3D convention stall builder and acrylic merch preview studio by Masta Dan.',
    },
    accessibility: {
      skipToContent: 'Skip to main content',
      goToShop: 'Go to shopping page',
      backToTop: 'Back to top',
      toggleNav: 'Toggle navigation',
      primaryNav: 'Primary navigation',
      languageSelection: 'Language selection',
      brandHome: 'Masta Dan home',
      openCart: 'Open shopping cart',
      openShop: 'Open shopping page',
      socialLinks: 'Social media links',
      scrollToAbout: 'Scroll to About us',
    },
    brand: {
      english: 'Masta Dan',
      traditionalChinese: 'Masta Dan Progress Raid Party',
    },
    navigation: {
      home: 'Home',
      about: 'About us',
      shopping: 'Shopping',
      contacts: 'Contacts',
      tools: 'Tools',
      newBadge: 'NEW',
      apps: 'Apps',
      comingSoon: 'Soon',
      comingSoonTitle: 'Coming soon',
    },
    hero: {
      traditionalChinese: 'Masta Dan Progress Raid Party',
      titleFirst: 'MASTA',
      titleSecond: 'DAN',
      note: 'Raiding our deadlines (in progress)…',
      since: 'Since 2025',
      image: 'assets/images/hero/home-hero.png',
      imageAlt: 'The Masta Dan character crew',
      loadingLabel: 'Hero layer assets loading',
      loadingHint: 'Place transparent PNGs in public/assets/images/hero/layers/',
      fallbackLabel: 'Homepage hero / banner image',
      fallbackHint: 'Place at public/assets/images/hero/home-hero.png',
    },
    homeAbout: {
      heading: 'About us',
      traditionalChinese: [
        '“Hey everyone! We’re Masta Dan — officially the ‘Masta Dan Progress Raid Party’ — an 8-member creative crew formed in 2025. Over the past year we’ve tabled at doujin events like CP and RG, coming away with tons of new work and great memories! This year we’re branching out even further with fresh doujinshi, zines and new merch. Come check out our IG and follow whatever we’re cooking up next!',
        'We’re always dropping new updates — behind-the-scenes WIPs, con snapshots and sneak peeks at limited-run goods! Huge thanks for cheering us on and keeping our spirits high so we can keep making things full of surprises. Stick around with our party — let’s make plenty more great memories together!”',
      ],
      teamPhotoAlt: 'Masta Dan team members together at an event',
      teamPhotoLabel: 'Team photograph',
    },
    members: {
      heading: 'Members',
      aboutPageHeading: 'MEMBERS',
      portraitAlt: 'Portrait of {name}',
      socialProfilesAria: '{name} social profiles',
      onPlatformAria: '{name} on {platform}',
      hint: 'Member image · square PNG',
    },
    journey: {
      pageHeading: 'MASTA DAN',
      heading: 'OUR JOURNEY',
      yearTrail: 'Event Trail',
      timelineAria: 'Masta Dan 2026 event timeline',
      controlsAria: 'Timeline controls',
      scrollPrevAria: 'Scroll to earlier events',
      scrollNextAria: 'Scroll to later events',
      overseasAria: 'Overseas event (outside Hong Kong)',
      nice2MapAria: 'Open the NiCE2 booth map for L47-48',
      pickUpChekiAria: 'Pick up {name} event Polaroid',
      chekiFallbackAlt: '{name} event photo',
      chekiPutDownCaption: 'Click again or press Escape to put the photo down.',
      chekiViewerAria: 'Event photo viewer',
      chekiCloseAria: 'Put photo down',
      chekiViewerHint: 'MOVE TO TILT · CLICK OUTSIDE TO CLOSE',
      countdown: {
        dateTba: 'Date TBA',
        statusLive: 'Happening Now',
        statusPrevious: 'Last Stop',
        statusPast: 'Past Stop',
        statusNext: 'Next Stop',
        statusUpcoming: 'Upcoming',
        prefixRemaining: 'IN',
        unitToday: 'TODAY!',
        unitDate: 'DATE',
        unitDaySingular: 'DAY',
        unitDayPlural: 'DAYS',
        unitLive: 'LIVE!',
        kickerNext: 'Next Stop',
        kickerLive: 'Happening Right Now!',
        fallbackEventName: 'Next Event',
        srLive: '{name} is happening right now',
        srToday: '{name} starts today',
        srDays: '{days} days until {name}',
        srTba: '{name} date to be announced',
        srTbaFallback: 'Next event date to be announced',
      },
    },
    catalogue: {
      kicker: 'Future shop',
      heading: 'Catalogue preview',
      body:
        'This section reserves the product-card rhythm for the Shopify phase. Products, prices and checkout are intentionally not live yet.',
      productAlt: 'Future product {number}',
      productLabel: 'Product {number}',
      productHint: 'Product image · 4:5 WebP',
      titlePending: 'Product title pending',
      pricePending: 'Price pending',
      placeholderAria: 'Future Shopify integration',
      placeholderTitle: 'Shopify Buy Button reserved',
      placeholderBody: 'Products, cart state and hosted checkout will mount here during the commerce phase.',
    },
    shop: {
      pageHeading: 'SHOPPING',
      sectionAria: 'Storefront API shopping products',
      filtersAria: 'Shop filters',
      regionCaption: 'Region',
      regionGroupAria: 'Select region and currency',
      hkLabel: 'Hong Kong',
      twLabel: 'Taiwan',
      twNoticeBefore:
        'Heads up: NT$ prices are shown for reference only right now. Shopping from Hong Kong? Switch back to',
      twNoticeAfter: '.',
      filterByTheme: 'By Series',
      filterByCreator: 'By Creator',
      searchLabel: 'Search goods',
      searchAllPlaceholder: 'Search all goods…',
      searchFilterPlaceholder: 'Search in {filter}…',
      statusLoading: 'Loading goods…',
      statusSearching: 'Searching…',
      statusPreparing: 'Coming soon…',
      statusEmpty: 'No matching goods found.',
      statusLoadingMore: 'Loading more…',
      retry: 'Try again',
      loadMore: 'Load more',
      imagePending: 'Image pending',
      soldOut: 'Sold out',
      viewDetails: 'View details',
      closeProductAria: 'Close product details',
      productTagsAria: 'Product tags',
      variantLabel: 'Style',
      quantityLabel: 'Quantity',
      addingToCart: 'Adding…',
      addToCart: 'Add to cart',
      cartTitle: 'Cart',
      closeCartAria: 'Close cart',
      emptyCart: 'Your cart is empty right now.',
      remove: 'Remove',
      subtotal: 'Subtotal',
      checkout: 'Checkout',
      configWarningTitle: 'Storefront API not configured',
      configWarningBody: 'Add PUBLIC_SHOPIFY_STOREFRONT_TOKEN to your local `.env` or GitHub variables.',
      errorNotConfigured: 'Storefront API is not configured yet. Please add PUBLIC_SHOPIFY_STOREFRONT_TOKEN.',
      errorLoadFailed: 'Couldn’t load goods right now. Give it a moment and try again.',
      errorReloadPage: 'Couldn’t load goods. Please refresh the page.',
      noscript: 'Please enable JavaScript to browse goods and check out.',
      errorCartMarketReset: 'Couldn’t carry your previous cart over to this region — please re-add your items.',
      errorCartMarketSwitch: 'Couldn’t switch cart region right now. Please try again in a moment.',
      errorCartAdd: 'Couldn’t add that to your cart right now. Please try again shortly.',
      errorCartUpdate: 'Couldn’t update your cart right now. Please try again shortly.',
    },
    contact: {
      heading: 'Contacts',
      body: 'Follow along! See where we’re popping up next, peek at new merch WIPs and catch our latest drops (｡•̀ᴗ-)✧',
      followLabel: 'Follow us',
      emailLabel: 'Email us',
      email: 'masterdlnm2025@gmail.com',
      emailUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=masterdlnm2025%40gmail.com',
      artAlt: 'Masta Dan contact illustration',
      artLabel: 'Contact illustration or social feed',
    },
    about: {
      eyebrow: 'Our small but mighty party',
      heading: 'About Masta Dan',
      intro: 'Eight makers. Many characters. One shared determination to turn delightful ideas into real things.',
      storyKicker: 'Our story',
      storyHeading: 'A creative group in progress',
      storyLead:
        'Masta Dan began in 2025 as a team of creators with different disciplines and one shared world of ideas.',
      storyBody: [
        'We table across Hong Kong and overseas conventions, bringing together illustration, design, photography and code under one banner.',
        'As our party grows, this space celebrates the humans behind the booth: who makes the work, why we love it and what everyone brings to the table.',
      ],
      traditionalChinese: 'Masta Dan Progress Raid Party',
    },
    cta: {
      kicker: 'Still curious?',
      heading: 'Come catch up with us.',
      body: 'New work, event notes and shop updates drop first on our social channels.',
      label: 'Find us online',
    },
    footer: {
      socialLabel: 'Our social media',
      contactLabel: 'Contact us',
      message: 'Thank you for watching',
      copyrightSuffix: 'Masta Dan. Work in progress, happily.',
    },
  },
  ja: {
    metadata: {
      homeTitle: 'Masta Dan（マスター団）— クリエイティブサークル',
      homeDescription:
        '香港発の同人・クリエイティブサークル「Masta Dan（マスター団進捗討伐組）」。同人誌やオリジナルグッズ、楽しい作品を制作中！',
      aboutTitle: '私たちについて — Masta Dan（マスター団）',
      aboutDescription: '香港発のクリエイティブサークル Masta Dan のイベント出展履歴とメンバー紹介。',
      shopTitle: 'ショップ · Masta Dan（マスター団）',
      shopDescription: 'Masta Dan（マスター団）の同人誌・グッズ通販ページ。',
      shopArchiveTitle: 'ショップ（アーカイブ版） · Masta Dan',
      shopArchiveDescription: 'Shopify Buy Button 版ショップのアーカイブページ。',
      toolsTitle: 'ツール · Masta Dan（マスター団）',
      toolsDescription: 'Masta Dan による同人イベント用3Dブース設営シミュレーター＆アクリルグッズ3Dプレビューツール。',
    },
    accessibility: {
      skipToContent: 'メインコンテンツへスキップ',
      goToShop: 'ショップページへ移動',
      backToTop: 'ページの先頭へ戻る',
      toggleNav: 'ナビゲーションメニューを開閉',
      primaryNav: 'メインナビゲーション',
      languageSelection: '言語選択',
      brandHome: 'Masta Dan ホーム',
      openCart: 'カートを開く',
      openShop: 'ショップページを開く',
      socialLinks: '公式SNSリンク',
      scrollToAbout: '私たちについてへスクロール',
    },
    brand: {
      english: 'Masta Dan',
      traditionalChinese: 'マスター団進捗討伐組',
    },
    navigation: {
      home: 'ホーム',
      about: '私たちについて',
      shopping: 'ショップ',
      contacts: 'コンタクト',
      tools: 'ツール',
      newBadge: 'NEW',
      apps: 'アプリ',
      comingSoon: '準備中',
      comingSoonTitle: 'ただいま準備中',
    },
    hero: {
      traditionalChinese: 'マスター団進捗討伐組',
      titleFirst: 'MASTA',
      titleSecond: 'DAN',
      note: 'ただいま進捗討伐中…！',
      since: 'Since 2025',
      image: 'assets/images/hero/home-hero.png',
      imageAlt: 'Masta Dan キャラクター集合イラスト',
      loadingLabel: 'ヒーロー画像を読み込み中',
      loadingHint: 'public/assets/images/hero/layers/ に透過PNGを配置してください',
      fallbackLabel: 'トップページ ヒーロー画像',
      fallbackHint: 'public/assets/images/hero/home-hero.png に配置してください',
    },
    homeAbout: {
      heading: '私たちについて',
      traditionalChinese: [
        '「みなさん、こんにちは！2025年に正式結成した8人組クリエイティブサークル『マスター団進捗討伐組（Masta Dan）』です！昨年は香港のCPやRGなどの同人イベントにもサークル参加して、たくさんの作品と思い出が生まれました。今年はさらに創作の幅を広げて、新刊の同人誌や新作グッズをどんどん出していく予定です！ぜひ私たちのIGを覗いて、最新の動きをチェックしてくださいね！',
        '制作中の進捗や舞台裏、イベント当日のオフショット、限定グッズの予告なども随時アップしていきます！いつも応援し、背中を押してくださるみなさんのおかげで、驚きとワクワクが詰まった作品づくりを続けられています。これからも私たちのパーティと一緒に、楽しい思い出をたくさん作っていきましょう！」',
      ],
      teamPhotoAlt: 'イベント会場での Masta Dan メンバー集合写真',
      teamPhotoLabel: 'チーム写真',
    },
    members: {
      heading: 'メンバー',
      aboutPageHeading: 'メンバー',
      portraitAlt: '{name} のプロフィール画像',
      socialProfilesAria: '{name} のSNSリンク',
      onPlatformAria: '{name} の {platform}',
      hint: 'メンバー画像 · 正方形 PNG',
    },
    journey: {
      pageHeading: 'MASTA DAN',
      heading: '活動の軌跡',
      yearTrail: 'イベント足跡',
      timelineAria: 'Masta Dan 2026 イベントタイムライン',
      controlsAria: 'タイムライン操作',
      scrollPrevAria: '前のイベントへスクロール',
      scrollNextAria: '次のイベントへスクロール',
      overseasAria: '海外遠征イベント（香港以外）',
      nice2MapAria: 'NiCE2 スペース L47-48 の配置図を開く',
      pickUpChekiAria: '{name} のイベントチェキを手に取る',
      chekiFallbackAlt: '{name} イベント写真',
      chekiPutDownCaption: 'もう一度クリックするか Escape キーでチェキを戻します。',
      chekiViewerAria: 'イベントチェキビューアー',
      chekiCloseAria: 'チェキを戻す',
      chekiViewerHint: 'マウスを動かして傾ける · 外側をクリックして閉じる',
      countdown: {
        dateTba: '日程未定',
        statusLive: '開催中',
        statusPrevious: '前回のイベント',
        statusPast: '過去のイベント',
        statusNext: '次回のイベント',
        statusUpcoming: '今後のイベント',
        prefixRemaining: 'あと',
        unitToday: '本日開催！',
        unitDate: '日程',
        unitDaySingular: '日',
        unitDayPlural: '日',
        unitLive: '開催中！',
        kickerNext: '次の出展',
        kickerLive: 'ただいま開催中！',
        fallbackEventName: '次回のイベント',
        srLive: '{name} ただいま開催中',
        srToday: '{name} 本日スタート',
        srDays: '{name} まであと {days} 日',
        srTba: '{name} 日程未定',
        srTbaFallback: '次回イベント日程未定',
      },
    },
    catalogue: {
      kicker: 'ショップ準備中',
      heading: 'カタログプレビュー',
      body: 'このセクションはショップ公開前のプレビュー枠です。商品・価格・決済はまだ公開されていません。',
      productAlt: '公開予定グッズ {number}',
      productLabel: 'グッズ {number}',
      productHint: '商品画像 · 4:5 WebP',
      titlePending: '商品名準備中',
      pricePending: '価格未定',
      placeholderAria: 'Shopify 連携プレビュー',
      placeholderTitle: 'Shopify ショップ準備枠',
      placeholderBody: 'ショップ公開フェーズで商品一覧・カート・決済がここに表示されます。',
    },
    shop: {
      pageHeading: 'ショップ',
      sectionAria: 'オンラインショップ商品一覧',
      filtersAria: '商品フィルター',
      regionCaption: '地域',
      regionGroupAria: '地域と通貨を選択',
      hkLabel: '香港',
      twLabel: '台湾',
      twNoticeBefore:
        'ご注意：台湾ドル（NT$）の価格表は現在参考表示となっております。香港からご利用の方は',
      twNoticeAfter: 'をお選びください。',
      filterByTheme: '作品別',
      filterByCreator: 'クリエイター別',
      searchLabel: 'グッズを検索',
      searchAllPlaceholder: 'すべてのグッズを検索…',
      searchFilterPlaceholder: '{filter} のグッズを検索…',
      statusLoading: 'グッズを読み込み中…',
      statusSearching: '検索中…',
      statusPreparing: '準備中…',
      statusEmpty: '該当するグッズが見つかりませんでした',
      statusLoadingMore: '読み込み中…',
      retry: '再試行',
      loadMore: 'もっと見る',
      imagePending: '画像準備中',
      soldOut: '品切れ中',
      viewDetails: '詳細を見る',
      closeProductAria: '商品詳細を閉じる',
      productTagsAria: '商品タグ',
      variantLabel: '種類',
      quantityLabel: '数量',
      addingToCart: '追加中…',
      addToCart: 'カートに入れる',
      cartTitle: 'カート',
      closeCartAria: 'カートを閉じる',
      emptyCart: 'カートはまだ空っぽです。',
      remove: '削除',
      subtotal: '小計',
      checkout: 'レジへ進む',
      configWarningTitle: 'Storefront API が未設定です',
      configWarningBody: 'ローカルの `.env` または GitHub Variables に PUBLIC_SHOPIFY_STOREFRONT_TOKEN を追加してください。',
      errorNotConfigured: 'Storefront API が設定されていません。PUBLIC_SHOPIFY_STOREFRONT_TOKEN を追加してください。',
      errorLoadFailed: 'グッズを読み込めませんでした。しばらくしてから再度お試しください。',
      errorReloadPage: 'グッズを読み込めませんでした。ページを再読み込みしてください。',
      noscript: 'グッズの閲覧・ご購入には JavaScript を有効にしてください。',
      errorCartMarketReset: '以前のカートを現在の地域に引き継げなかったため、商品をもう一度カートへ追加してください。',
      errorCartMarketSwitch: 'カートの地域を切り替えられませんでした。しばらくしてから再度お試しください。',
      errorCartAdd: 'カートに追加できませんでした。しばらくしてから再度お試しください。',
      errorCartUpdate: 'カートを更新できませんでした。しばらくしてから再度お試しください。',
    },
    contact: {
      heading: 'コンタクト',
      body: 'フォローしてね！次の出展イベントや新作グッズの進捗、最新ニュースをお届けします (｡•̀ᴗ-)✧',
      followLabel: 'フォローする',
      emailLabel: 'メールを送る',
      email: 'masterdlnm2025@gmail.com',
      emailUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=masterdlnm2025%40gmail.com',
      artAlt: 'Masta Dan コンタクトイラスト',
      artLabel: 'コンタクトイラスト',
    },
    about: {
      eyebrow: '小さくて頼もしい私たちのパーティ',
      heading: 'Masta Dan について',
      intro: '8人のクリエイター、たくさんのキャラクター。「楽しいアイデアをカタチにする」というひとつの想い。',
      storyKicker: '私たちのストーリー',
      storyHeading: '進化し続けるクリエイティブ集団',
      storyLead:
        'Masta Dan は、異なる得意分野を持つクリエイターたちがひとつの世界観を共有して2025年に結成したチームです。',
      storyBody: [
        '香港や海外の同人即売会・イベントに出展し、イラスト・デザイン・写真・プログラミングを持ち寄って作品を作っています。',
        'プロジェクトが広がっていく中でも、ここは作り手たちの素顔と「好き！」が集まる場所であり続けます。',
      ],
      traditionalChinese: 'マスター団進捗討伐組',
    },
    cta: {
      kicker: 'もっと知りたい？',
      heading: '気軽に遊びにきてね！',
      body: '新作の進捗やイベント参加情報、通販のお知らせはSNSで随時発信中です。',
      label: 'SNSをチェック',
    },
    footer: {
      socialLabel: '公式SNS',
      contactLabel: 'お問い合わせ',
      message: '見てくれてありがとう！',
      copyrightSuffix: 'Masta Dan. 楽しくマイペースに制作進行中！',
    },
  },
};

export const siteCopy = siteCopyByLocale.zh;

export function getSiteCopy(locale: Locale = 'zh'): SiteCopy {
  return siteCopyByLocale[locale] ?? siteCopyByLocale.zh;
}
