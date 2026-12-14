/* ==========================================================================
   B&B STUDIO — projects.js
   --------------------------------------------------------------------------
   ALL project showcase data lives in this file.
   To add a project:    copy one { ... } block and fill it in.
   To edit a project:   change its fields below.
   To delete a project: remove its whole { ... } block (including commas).

   FIELDS
     title        { fa, en }   Project name (Persian / English)
     description  { fa, en }   Short description shown on the card
     category     { fa, en }   Optional small label above the title
     tags         [ ... ]      Optional list of technology tags
     color        string       Card color: "project-color-one" |
                               "project-color-two" | "project-color-three"
     symbol       string       Small icon shown on the card top
     status       string       "completed" | "building" | "preparing" |
                               "reviewing"  (shown as a badge)
     link         string       Optional external URL ("" = no link)
     image        string       Optional image URL/path ("" = colored card)
     featured     true/false   Show in the homepage preview (max 3 shown)
   ========================================================================== */

const PROJECTS = [

  /* 01 — Atlas Planner */
  {
    title:       { fa: "Atlas Planner", en: "Atlas Planner" },
    description: {
      fa: "برنامه مدیریت برنامه روزانه با رابط گرافیکی مدرن و سبک طراحی Glassmorphism. ساخته‌شده با Python و PySide6.",
      en: "A daily planning application with a modern Glassmorphism interface, built with Python and PySide6."
    },
    category:    { fa: "نرم‌افزار دسکتاپ", en: "Desktop Software" },
    tags:        ["Python", "PySide6", "UI Design"],
    color:       "project-color-one",
    symbol:      "⌘",
    status:      "completed",
    link:        "",
    image:       "",
    featured:    true
  },

  /* 02 — WordPress store */
  {
    title:       { fa: "فروشگاه اینترنتی وردپرسی", en: "WordPress Online Store" },
    description: {
      fa: "طراحی و مدیریت یک وب‌سایت فروشگاهی با WordPress و Elementor؛ شامل طراحی صفحات، شخصی‌سازی رابط کاربری، بهینه‌سازی عملکرد و SEO.",
      en: "Design and management of an online store using WordPress and Elementor, including page design, UI customization, performance optimization and SEO."
    },
    category:    { fa: "طراحی وب‌سایت", en: "Website Design" },
    tags:        ["WordPress", "Elementor", "SEO"],
    color:       "project-color-two",
    symbol:      "✧",
    status:      "completed",
    link:        "",
    image:       "",
    featured:    false
  },

  /* 03 — Dental website */
  {
    title:       { fa: "وب‌سایت خدمات دندانپزشکی", en: "Dental Services Website" },
    description: {
      fa: "طراحی صفحات وب‌سایت انگلیسی در حوزه دندانپزشکی و خدمات محافظت از دهان و دندان.",
      en: "Design of English website pages for dental services and oral health care."
    },
    category:    { fa: "طراحی وب", en: "Web Design" },
    tags:        ["Web Design", "English"],
    color:       "project-color-three",
    symbol:      "◈",
    status:      "completed",
    link:        "",
    image:       "",
    featured:    false
  },

  /* 04 — Game development */
  {
    title:       { fa: "پروژه‌های بازی‌سازی", en: "Game Development Projects" },
    description: {
      fa: "تجربه کار با موتورهای بازی‌سازی Unreal Engine و Godot با هدف یادگیری و توسعه بازی‌های سه‌بعدی.",
      en: "Experience with Unreal Engine and Godot, focused on learning and developing 3D games."
    },
    category:    { fa: "بازی‌سازی", en: "Game Development" },
    tags:        ["Unreal Engine", "Godot", "Game Dev"],
    color:       "project-color-one",
    symbol:      "◈",
    status:      "building",
    link:        "",
    image:       "",
    featured:    false
  },

  /* 05 — Talayedaran water polo (live site) */
  {
    title:       { fa: "طلایه‌داران — واترپلو", en: "Talayedaran — Water Polo" },
    description: {
      fa: "وب‌سایت اختصاصی ورزش واترپلو با طراحی مدرن و تجربه کاربری روان؛ شامل معرفی تیم، مسابقات و اطلاعات مرتبط با واترپلو.",
      en: "A dedicated water polo website with modern design and smooth user experience, featuring team profiles, competitions and related information."
    },
    category:    { fa: "ورزش و طراحی وب", en: "Sports & Web Design" },
    tags:        ["Next.js", "Web Design", "Sports"],
    color:       "project-color-two",
    symbol:      "↗",
    status:      "completed",
    link:        "https://talaedaran.vercel.app/",
    image:       "",
    featured:    false
  },

  /* 06 — B&B CITY */
  {
    title:       { fa: "B&B CITY", en: "B&B CITY" },
    description: {
      fa: "پروژه ساخت یک شهر سه‌بعدی تعاملی با محیط شهری، شخصیت‌ها و سیستم‌های مختلف. توسعه با Babylon.js و فناوری‌های وب.",
      en: "An interactive 3D city project with urban environments, characters and different systems, developed with Babylon.js and web technologies."
    },
    category:    { fa: "بازی و شبیه‌سازی سه‌بعدی", en: "3D Game & Simulation" },
    tags:        ["Babylon.js", "JavaScript", "3D Game"],
    color:       "project-color-three",
    symbol:      "🏙",
    status:      "building",
    link:        "",
    image:       "",
    featured:    true
  },

  /* 07 — B&B FRONTIER */
  {
    title:       { fa: "B&B FRONTIER", en: "B&B FRONTIER" },
    description: {
      fa: "پروژه‌ای برای ساخت یک تجربه بازی تعاملی با دنیایی قابل گسترش.",
      en: "A project focused on creating an interactive gaming experience in an expandable world."
    },
    category:    { fa: "بازی و سرگرمی", en: "Gaming & Entertainment" },
    tags:        ["JavaScript", "HTML", "Game Dev"],
    color:       "project-color-one",
    symbol:      "✧",
    status:      "building",
    link:        "",
    image:       "",
    featured:    true
  }

];
