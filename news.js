/* ==========================================================================
   B&B STUDIO — news.js
   --------------------------------------------------------------------------
   ALL public news data lives in this file.
   To add a news item:    copy one { ... } block and fill it in.
   To edit a news item:   change its fields below.
   To delete a news item: remove its whole { ... } block (including commas).
   news.html renders the cards and articles automatically — never edit
   news.html to manage content.

   FIELDS
     id          number     Unique number, used in the link "#post-<id>"
     title       { fa, en } Headline (Persian / English)
     date        string     Publish date "YYYY-MM-DD" (shown as Y/M/D)
     description { fa, en } Short text shown on the news card
     body        { fa, en } Full article HTML (optional; if omitted the
                            description is shown as the article text)
     image       string     Optional cover image URL/path ("" = no image)
     link        string     Card link target; default "#post-<id>"
   ========================================================================== */

const NEWS_ITEMS = [

  /* 1 — Welcome post */
  {
    id: 1,
    title: {
      fa: "به وب‌سایت جدید &B Studio خوش آمدید",
      en: "Welcome to the new B&B Studio website"
    },
    date: "2026-12-14",
    description: {
      fa: "در این بخش خبرها، اطلاعیه‌هنی‌های رسمی B&B Studio منتشر می‌شوند. همین حالا سری به پروژه‌ها و خدمات ما بزنید.",
      en: "News, announcements and official updates from B&B Studio are published here. Check out our projects and services in the meantime."
    },
    body: {
      fa: "<p>سلام! از حضور شما در وب‌سایت B&amp;B Studio سپاسگزاریم.</p><p>در این بخش، خبرها، اطلاعیه‌ها و به‌روزرسانی‌های رسمی مجموعه منتشر می‌شوند. برای مشاهده نمونه‌کارها و پروژه‌های ما می‌توانید به صفحه پروژه‌ها مراجعه کنید و برای شروع همکاری از صفحه تماس با ما استفاده کنید.</p><p>با احترام،<br>تیم B&amp;B Studio</p>",
      en: "<p>Hello! Thank you for visiting the B&amp;B Studio website.</p><p>News, announcements and official updates from the studio are published in this section. You can browse our projects on the Projects page and reach out through the Contact page to start a collaboration.</p><p>Best regards,<br>The B&amp;B Studio Team</p>"
    },
    image: "",
    link: "#post-1"
  }
   


];

