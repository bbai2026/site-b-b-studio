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
   
/* 2 — Google AI Pro Celebration Championship */
{
  id: 2,
  title: {
    fa: "🏆 مسابقات ویژه B&B Studio به مناسبت خرید Google AI Pro",
    en: "🏆 B&B Studio Championship — Google AI Pro Celebration"
  },
  date: "2026-12-15",
  description: {
    fa: "به مناسبت خرید Google AI Pro، مسابقات ویژه B&B Studio برگزار می‌شود! برای شرکت در مسابقه، فقط کافی است نام خود را در کامنت همین پیام بنویسید. قهرمان مسابقات برنده یک محصول ساخت بازی 2D و ۹۶٪ تخفیف ویژه ساخت بازی 3D خواهد شد.",
    en: "To celebrate the purchase of Google AI Pro, B&B Studio is launching a special championship! To participate, simply write your name in the comments of the announcement. The champion will win a 2D game development product and a special 96% discount on 3D game development."
  },
  body: {
    fa: "<h2>🏆 مسابقات ویژه B&B Studio</h2><p>به مناسبت خرید Google AI Pro، یک دوره مسابقات هیجان‌انگیز در B&B Studio برگزار می‌شود.</p><h3>🎮 نحوه شرکت</h3><p>شرکت در مسابقه بسیار ساده است! فقط کافی است نام خود را در کامنت همین پیام بنویسید.</p><h3>🎯 مراحل مسابقه</h3><ul><li>تقسیم شرکت‌کنندگان به ۴ گروه با چرخانه</li><li>برگزاری مراحل حذفی</li><li>رسیدن به ۴ نفر نهایی</li><li>دو مرحله چرخانه برای تعیین فینالیست‌ها</li><li>دویل نهایی برای مشخص شدن قهرمان</li></ul><h3>🎁 جوایز قهرمان</h3><ul><li>🥇 یک محصول ساخت بازی 2D</li><li>🔥 ۹۶٪ تخفیف ویژه ساخت بازی 3D</li></ul><p><strong>📢 فقط اسم خود را در کامنت همین پیام بنویسید تا وارد مسابقه شوید!</strong></p><p>🚀 منتظر رقابت جذاب شما هستیم!</p><p><strong>B&B Studio | ایده‌ها را واقعی می‌کنیم</strong></p>",
    en: "<h2>🏆 B&B Studio Special Championship</h2><p>To celebrate the purchase of Google AI Pro, B&B Studio is organizing an exciting championship.</p><h3>🎮 How to Participate</h3><p>Participation is simple! Just write your name in the comments of this announcement.</p><h3>🎯 Competition Stages</h3><ul><li>Participants are divided into 4 groups using a spinning wheel.</li><li>Elimination rounds take place.</li><li>The final 4 participants are selected.</li><li>Two spinning-wheel rounds determine the finalists.</li><li>A final duel decides the champion.</li></ul><h3>🎁 Champion's Prizes</h3><ul><li>🥇 One 2D game development product</li><li>🔥 A special 96% discount on 3D game development</li></ul><p><strong>📢 Simply write your name in the comments of this announcement to enter!</strong></p><p>🚀 We look forward to an exciting competition!</p><p><strong>B&B Studio | We turn ideas into reality</strong></p>"
  },
  image: "",
  link: "#post-2"
}


];

