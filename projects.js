
/* ==========================================================================
   B&B STUDIO — projects.js
   Official Project Showcase
   ========================================================================== */

const PROJECTS = [

  /* 01 — B&B DRIVE */
  {
    title: { fa: "B&B DRIVE", en: "B&B DRIVE" },
    description: {
      fa: "بازی رانندگی دوبعدی با فیزیک خودرو، مأموریت‌های متنوع، مسابقات، سیستم آسیب و تعمیر خودرو و قابلیت چندنفره آنلاین. نسخه 0.9 BETA منتشر شده است.",
      en: "A 2D driving game featuring vehicle physics, missions, racing, vehicle damage and repair systems, and online multiplayer. Version 0.9 BETA is now released."
    },
    category: { fa: "بازی‌سازی", en: "Game Development" },
    tags: ["JavaScript", "HTML5", "CSS", "WebSocket"],
    color: "project-color-one",
    symbol: "🚗",
    status: "reviewing",
    link: "https://github.com/baard2024/B-B-2D-DRIV/releases/tag/V0.9",
    image: "",
    featured: true
  },

  /* 02 — ORVEX */
  {
    title: { fa: "ORVEX", en: "ORVEX" },
    description: {
      fa: "پیام‌رسان اجتماعی با تمرکز بر گفتگوهای شخصی و گروهی، جوامع عمومی و خصوصی و مدیریت هوشمند ارتباطات. در حال توسعه با Flutter برای Android و iOS.",
      en: "A social messaging platform focused on personal and group conversations, public and private communities, and organized communication. Being developed with Flutter for Android and iOS."
    },
    category: { fa: "اپلیکیشن موبایل", en: "Mobile Application" },
    tags: ["Flutter", "Dart", "Android", "iOS"],
    color: "project-color-two",
    symbol: "💬",
    status: "building",
    link: "",
    image: "",
    featured: true
  },

  /* 03 — CryptoLens */
  {
    title: { fa: "CryptoLens", en: "CryptoLens" },
    description: {
      fa: "اپلیکیشن اندرویدی آموزش و تمرین بازار ارزهای دیجیتال با دستیار Atlas AI، هشدارهای قیمتی و سیستم معاملات مجازی. نسخه 1.0.0 منتشر شده است.",
      en: "An Android application for cryptocurrency education and virtual trading, featuring Atlas AI, price alerts and a virtual trading system. Version 1.0.0 is released."
    },
    category: { fa: "هوش مصنوعی و مالی", en: "AI & Finance" },
    tags: ["Android", "Atlas AI", "Crypto", "AI"],
    color: "project-color-three",
    symbol: "₿",
    status: "completed",
    link: "https://github.com/barmangame/cryptolens/releases/tag/1.0.0",
    image: "",
    featured: true
  },

  /* 04 — Atlas Planner */
  {
    title: { fa: "Atlas Planner", en: "Atlas Planner" },
    description: {
      fa: "نرم‌افزار مدیریت برنامه روزانه با رابط گرافیکی مدرن و سبک Glassmorphism، توسعه‌یافته با Python و PySide6.",
      en: "A daily planning application with a modern Glassmorphism interface, built with Python and PySide6."
    },
    category: { fa: "نرم‌افزار دسکتاپ", en: "Desktop Software" },
    tags: ["Python", "PySide6", "UI Design"],
    color: "project-color-one",
    symbol: "⌘",
    status: "completed",
    link: "",
    image: "",
    featured: false
  },

  /* 05 — WordPress Store */
  {
    title: { fa: "فروشگاه اینترنتی وردپرسی", en: "WordPress Online Store" },
    description: {
      fa: "طراحی و مدیریت وب‌سایت فروشگاهی با WordPress و Elementor، شامل طراحی صفحات، شخصی‌سازی رابط کاربری و بهینه‌سازی SEO.",
      en: "An online store built with WordPress and Elementor, including page design, UI customization and SEO optimization."
    },
    category: { fa: "طراحی وب‌سایت", en: "Website Design" },
    tags: ["WordPress", "Elementor", "SEO"],
    color: "project-color-two",
    symbol: "✧",
    status: "completed",
    link: "",
    image: "",
    featured: false
  },

  /* 06 — Dental Website */
  {
    title: { fa: "وب‌سایت خدمات دندانپزشکی", en: "Dental Services Website" },
    description: {
      fa: "طراحی صفحات انگلیسی وب‌سایت در حوزه دندانپزشکی، مراقبت و سلامت دهان و دندان.",
      en: "English website page design for dental services and oral healthcare."
    },
    category: { fa: "طراحی وب", en: "Web Design" },
    tags: ["Web Design", "HTML", "English"],
    color: "project-color-three",
    symbol: "◈",
    status: "completed",
    link: "",
    image: "",
    featured: false
  },

  /* 07 — Game Development */
  {
    title: { fa: "پروژه‌های بازی‌سازی", en: "Game Development Projects" },
    description: {
      fa: "تجربه یادگیری و توسعه بازی‌های تعاملی با فناوری‌های مختلف بازی‌سازی و موتورهای سه‌بعدی.",
      en: "Learning and developing interactive games using different game development technologies and 3D engines."
    },
    category: { fa: "بازی‌سازی", en: "Game Development" },
    tags: ["Unreal Engine", "Godot", "Game Dev"],
    color: "project-color-one",
    symbol: "🎮",
    status: "building",
    link: "",
    image: "",
    featured: false
  },

  /* 08 — Talayedaran Water Polo */
  {
    title: { fa: "طلایه‌داران — واترپلو", en: "Talayedaran — Water Polo" },
    description: {
      fa: "وب‌سایت اختصاصی ورزش واترپلو با معرفی تیم، مسابقات و اطلاعات مرتبط با این ورزش.",
      en: "A dedicated water polo website featuring team information, competitions and related content."
    },
    category: { fa: "ورزش و طراحی وب", en: "Sports & Web Design" },
    tags: ["Next.js", "Web Design", "Sports"],
    color: "project-color-two",
    symbol: "↗",
    status: "completed",
    link: "https://talaedaran.vercel.app/",
    image: "",
    featured: false
  },

  /* 09 — B&B CITY */
  {
    title: { fa: "B&B CITY", en: "B&B CITY" },
    description: {
      fa: "پروژه ساخت یک شهر سه‌بعدی تعاملی با محیط شهری، شخصیت‌ها و سیستم‌های مختلف با استفاده از Babylon.js.",
      en: "An interactive 3D city project featuring urban environments, characters and various systems, developed with Babylon.js."
    },
    category: { fa: "بازی و شبیه‌سازی سه‌بعدی", en: "3D Game & Simulation" },
    tags: ["Babylon.js", "JavaScript", "3D"],
    color: "project-color-three",
    symbol: "🏙",
    status: "building",
    link: "",
    image: "",
    featured: false
  },

  /* 10 — B&B FRONTIER */
  {
    title: { fa: "B&B FRONTIER", en: "B&B FRONTIER" },
    description: {
      fa: "پروژه بازی تعاملی با هدف ایجاد دنیایی قابل گسترش و تجربه‌های متنوع بازی.",
      en: "An interactive game project focused on creating an expandable world and diverse gameplay experiences."
    },
    category: { fa: "بازی و سرگرمی", en: "Gaming & Entertainment" },
    tags: ["JavaScript", "HTML5", "Game Dev"],
    color: "project-color-one",
    symbol: "✧",
    status: "building",
    link: "",
    image: "",
    featured: false
  }

];
