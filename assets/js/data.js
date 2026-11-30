/* =========================================================
   Amin Dehnavi — Bilingual Data (Hero + Micro Icons + About)
   ========================================================= */

window.PORTFOLIO_DATA = {
  bgCodeSnippets: [
    {
      html: `<span class="kw">const</span> world = <span class="kw">await</span> buildDigital(<span class="kw">'full-stack'</span>);`,
      top: "12%",
      left: "4%",
      dur: "22s",
      delay: "0s",
      cx: "18px",
      cy: "-14px",
      mobileHide: false
    },
    {
      html: `<span class="kw">export</span> <span class="kw">interface</span> Architecture { scale: <span class="kw">true</span>; }`,
      top: "18%",
      left: "68%",
      dur: "25s",
      delay: "-4s",
      cx: "-16px",
      cy: "16px",
      mobileHide: false
    },
    {
      html: `<span class="kw">await</span> llm.stream({ model, context });`,
      top: "38%",
      left: "76%",
      dur: "20s",
      delay: "-8s",
      cx: "-20px",
      cy: "-12px",
      mobileHide: true
    },
    {
      html: `app.post(<span class="kw">'/api/v1/deploy'</span>, authGuard);`,
      top: "44%",
      left: "3%",
      dur: "24s",
      delay: "-3s",
      cx: "16px",
      cy: "18px",
      mobileHide: true
    },
    {
      html: `<span class="kw">return</span> Response.json({ status: <span class="kw">200</span> });`,
      top: "68%",
      left: "6%",
      dur: "21s",
      delay: "-6s",
      cx: "14px",
      cy: "-16px",
      mobileHide: false
    },
    {
      html: `<span class="kw">&lt;Canvas</span> theme=<span class="kw">"minimal"</span> motion=<span class="kw">"60fps"</span> /&gt;`,
      top: "74%",
      left: "64%",
      dur: "26s",
      delay: "-10s",
      cx: "-18px",
      cy: "-14px",
      mobileHide: true
    },
    {
      html: `<span class="kw">SELECT</span> id, title <span class="kw">FROM</span> systems <span class="kw">WHERE</span> live = <span class="kw">true</span>;`,
      top: "89%",
      left: "16%",
      dur: "23s",
      delay: "-5s",
      cx: "20px",
      cy: "12px",
      mobileHide: false
    },
    {
      html: `useEffect(() =&gt; syncStore(api), [ready]);`,
      top: "88%",
      left: "72%",
      dur: "19s",
      delay: "-2s",
      cx: "-14px",
      cy: "14px",
      mobileHide: true
    }
  ],

  // Tiny delicate icons flying inside the Hero dotted field
  microIcons: [
    {
      name: "React",
      color: "#61DAFB",
      top: "15%",
      left: "8%",
      size: 26,
      dur: "13s",
      delay: "0s",
      tx1: "22px",
      ty1: "-18px",
      tx2: "-14px",
      ty2: "16px",
      depth: 18,
      mobileHide: false,
      svg: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="2.2" fill="#61DAFB"/><g stroke="#61DAFB" stroke-width="1.4"><ellipse cx="12" cy="12" rx="10" ry="4.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)"/></g></svg>`
    },
    {
      name: "Vue",
      color: "#42B883",
      top: "20%",
      left: "86%",
      size: 24,
      dur: "15s",
      delay: "-2s",
      tx1: "-20px",
      ty1: "18px",
      tx2: "16px",
      ty2: "-14px",
      depth: 22,
      mobileHide: false,
      svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M2 4h4.2L12 14.1 17.8 4H22L12 21 2 4Z" fill="#42B883"/><path d="M6.2 4H10l2 3.6L14 4h3.8L12 14.1 6.2 4Z" fill="#35495E"/></svg>`
    },
    {
      name: "Tailwind",
      color: "#38BDF8",
      top: "14%",
      left: "30%",
      size: 23,
      dur: "12s",
      delay: "-1s",
      tx1: "16px",
      ty1: "14px",
      tx2: "-18px",
      ty2: "-12px",
      depth: 14,
      mobileHide: true,
      svg: `<svg viewBox="0 0 24 24" fill="#38BDF8"><path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12Z"/></svg>`
    },
    {
      name: "JavaScript",
      color: "#F7DF1E",
      top: "74%",
      left: "11%",
      size: 22,
      dur: "14s",
      delay: "-3s",
      tx1: "18px",
      ty1: "-20px",
      tx2: "-12px",
      ty2: "12px",
      depth: 20,
      mobileHide: false,
      svg: `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E"/><path d="M10.8 17.6c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-.9l1.1-.8c.2.3.5.5.9.5.4 0 .6-.2.6-.9v-5h1.5v5Zm2.4.1c.4.6 1 1 1.9 1 .8 0 1.2-.3 1.2-.8 0-.5-.4-.7-1.3-1.1l-.5-.2c-1.3-.5-2.1-1.2-2.1-2.5 0-1.3 1-2.2 2.5-2.2 1.1 0 1.9.4 2.4 1.3l-1.2.8c-.3-.5-.7-.7-1.2-.7-.5 0-.9.3-.9.7 0 .5.3.7 1.1 1l.5.2c1.5.6 2.3 1.2 2.3 2.6 0 1.5-1.2 2.4-2.8 2.4-1.5 0-2.5-.7-3-1.6l1.1-.9Z" fill="#111318"/></svg>`
    },
    {
      name: "HTML5",
      color: "#E34F26",
      top: "14%",
      left: "66%",
      size: 22,
      dur: "16s",
      delay: "-4s",
      tx1: "-16px",
      ty1: "18px",
      tx2: "14px",
      ty2: "-12px",
      depth: 16,
      mobileHide: true,
      svg: `<svg viewBox="0 0 24 24"><path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4Z" fill="#E34F26"/><path d="M7.5 7.5h9l-.3 2.5H10l.2 2h5.7l-.5 5.2-3.4 1-3.4-1-.2-2.4h2.2l.1 1 1.3.4 1.3-.4.2-2H8L7.5 7.5Z" fill="#fff"/></svg>`
    },
    {
      name: "CSS3",
      color: "#1572B6",
      top: "76%",
      left: "88%",
      size: 23,
      dur: "13.5s",
      delay: "-2.2s",
      tx1: "-20px",
      ty1: "-16px",
      tx2: "12px",
      ty2: "14px",
      depth: 19,
      mobileHide: false,
      svg: `<svg viewBox="0 0 24 24"><path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4Z" fill="#1572B6"/><path d="M7.4 7.5h9.2l-.3 2.4h-6.4l.2 1.9h6l-.5 5.3-3.6 1-3.6-1-.2-2.3h2.2l.1.9 1.5.4 1.5-.4.2-2.1H7.9l-.5-6.1Z" fill="#fff"/></svg>`
    },
    {
      name: "SCSS",
      color: "#CD6799",
      top: "44%",
      left: "92%",
      size: 22,
      dur: "15.5s",
      delay: "-5s",
      tx1: "-18px",
      ty1: "16px",
      tx2: "10px",
      ty2: "-18px",
      depth: 24,
      mobileHide: false,
      svg: `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" fill="#CD6799"/><text x="12" y="15.2" text-anchor="middle" font-family="monospace" font-weight="800" font-size="7" fill="#fff">SCSS</text></svg>`
    },
    {
      name: "MUI",
      color: "#007FFF",
      top: "46%",
      left: "5%",
      size: 23,
      dur: "12.8s",
      delay: "-1.6s",
      tx1: "20px",
      ty1: "14px",
      tx2: "-10px",
      ty2: "-18px",
      depth: 17,
      mobileHide: false,
      svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M2 5.5v7.2l2.6 1.5V9.9L9.5 12.7l4.9-2.8v4.3l-4.9 2.8v2.9l7.5-4.3V5.5L9.5 9.8 2 5.5Z" fill="#007FFF"/><path d="M17 15.6v2.9l5-2.9v-6l-2.6 1.5v3l-2.4 1.5Z" fill="#0059B2"/></svg>`
    },
    {
      name: "Capacitor",
      color: "#53B9FF",
      top: "83%",
      left: "69%",
      size: 23,
      dur: "14.5s",
      delay: "-3.6s",
      tx1: "14px",
      ty1: "-16px",
      tx2: "-16px",
      ty2: "10px",
      depth: 15,
      mobileHide: true,
      svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M4.5 14.5 14.5 4.5l3 3-10 10-3-3Z" fill="#53B9FF"/><path d="M6.5 16.5 16.5 6.5l3 3-10 10-3-3Z" fill="#119EFF" opacity="0.85"/></svg>`
    },
    {
      name: "Shadcn",
      color: "#94A3B8",
      top: "82%",
      left: "29%",
      size: 21,
      dur: "13.2s",
      delay: "-4.4s",
      tx1: "-16px",
      ty1: "-14px",
      tx2: "14px",
      ty2: "12px",
      depth: 16,
      mobileHide: true,
      svg: `<svg viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" fill="#18181B" stroke="#64748B" stroke-width="1.2"/><path d="M17.5 11.5 11.5 17.5M16.5 6.5 6.5 16.5" stroke="#F8FAFC" stroke-width="2" stroke-linecap="round"/></svg>`
    },
    {
      name: "Next.js",
      color: "#E2E8F0",
      top: "30%",
      left: "16%",
      size: 22,
      dur: "16s",
      delay: "-6s",
      tx1: "16px",
      ty1: "16px",
      tx2: "-14px",
      ty2: "-14px",
      depth: 21,
      mobileHide: true,
      svg: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#18181B" stroke="#94A3B8" stroke-width="1.2"/><path d="M8.5 16V8l7.8 10M15.5 8v4.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>`
    },
    {
      name: "TypeScript",
      color: "#3178C6",
      top: "30%",
      left: "79%",
      size: 21,
      dur: "14.2s",
      delay: "-2.8s",
      tx1: "-18px",
      ty1: "14px",
      tx2: "12px",
      ty2: "-16px",
      depth: 18,
      mobileHide: true,
      svg: `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6"/><text x="13" y="17.5" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="9.5" fill="#fff">TS</text></svg>`
    },
    {
      name: "Flutter",
      color: "#54C5F8",
      top: "64%",
      left: "77%",
      size: 22,
      dur: "13.8s",
      delay: "-1.9s",
      tx1: "-14px",
      ty1: "-18px",
      tx2: "16px",
      ty2: "12px",
      depth: 20,
      mobileHide: true,
      svg: `<svg viewBox="0 0 24 24" fill="none"><path d="M14.2 2 4.2 12l3.1 3.1L20.4 2h-6.2Z" fill="#54C5F8"/><path d="M14.2 11.2 8.9 16.5l3.1 3.1 8.4-8.4h-6.2Z" fill="#01579B"/><path d="M8.9 16.5 12 19.6l3.1-3.1-3.1-3.1-3.1 3.1Z" fill="#29B6F6"/></svg>`
    },
    {
      name: "Git",
      color: "#F05032",
      top: "62%",
      left: "19%",
      size: 21,
      dur: "15s",
      delay: "-3.4s",
      tx1: "16px",
      ty1: "-14px",
      tx2: "-14px",
      ty2: "14px",
      depth: 15,
      mobileHide: true,
      svg: `<svg viewBox="0 0 24 24"><path d="M21.6 11.2 12.8 2.4a1.2 1.2 0 0 0-1.7 0L9.2 4.3l2.3 2.3a1.4 1.4 0 0 1 1.8 1.8l2.2 2.2a1.4 1.4 0 1 1-.8.8l-2-2v5.4a1.4 1.4 0 1 1-1.2 0V9.3a1.4 1.4 0 0 1-.8-1.9L8.4 5.1 2.4 11.1a1.2 1.2 0 0 0 0 1.7l8.8 8.8a1.2 1.2 0 0 0 1.7 0l8.7-8.7a1.2 1.2 0 0 0 0-1.7Z" fill="#F05032"/></svg>`
    }
  ],

  i18n: {
    fa: {
      "brand.name": "امین دهنوی",
      "brand.tag": "Digital Builder",
      "nav.home": "شروع",
      "nav.about": "درباره من",
      "nav.services": "خدمات",
      "nav.projects": "پروژه‌ها",
      "nav.experience": "مسیر و مهارت‌ها",
      "nav.contact": "تماس",
      "nav.themeLight": "روشن",
      "nav.themeDark": "تیره",

      "hero.eyebrow": "خلاقیت در کد • تجربه کاربری مدرن",
      "hero.title": "سازنده دنیای دیجیتال",
      "hero.name": "امین دهنوی",
      "hero.subtitle": "سازنده دیجیتال • طراحی و توسعه فول‌استک وب، اپلیکیشن و ادغام هوش مصنوعی",
      "hero.cta": "آشنایی بیشتر با من",
      "hero.scroll": "اسکرول کنید",

      "about.badge": "درباره من",
      "about.heading": "ایده‌ها را به تجربه‌های زنده و هوشمند تبدیل می‌کنم",
      "about.lead": "من امین دهنوی هستم؛ یک سازنده دیجیتال که محصولات وب و اپلیکیشن را به‌صورت فول‌استک — از معماری رابط کاربری مدرن با React و Next.js تا منطق سرور، دیتابیس و ادغام هوش مصنوعی (LLM) — خلق می‌کنم.",
      "about.body": "از سامانه‌های بزرگ سازمانی و فروشگاهی فول‌استک تا اپلیکیشن‌های موبایل با Capacitor، PWA و Flutter — همیشه روی کیفیت مهندسی، ظرافت انیمیشن، کار تیمی دقیق و تحویل به‌موقع پروژه‌ها وسواس دارم.",
      "about.cardName": "امین دهنوی",
      "about.cardRole": "سازنده دیجیتال • Full-Stack",
      "about.location": "نیشابور، خراسان رضوی",
      "about.statExp": "سال تجربه عملی",
      "about.statProj": "پروژه شاخص",
      "about.statAward": "نیشابور و استان",
      "about.awardTitle": "برگزیده جشنواره امید فردا",
      "about.awardDesc": "رتبه اول نیشابور و سوم استان خراسان رضوی با اپلیکیشن مدیریت مالی (Flutter)",
      "about.edu1": "کارشناسی IT (علمی کاربردی نیشابور)",
      "about.edu2": "کاردانی نرم‌افزار (منتظری مشهد)",

      "services.badge": "خدمات و معماری",
      "services.heading": "چطور ایده شما را مهندسی و پیاده‌سازی می‌کنم؟",
      "services.sub": "یکی از خدمات زیر را انتخاب کنید تا نقشه معماری زنده، لایه‌های فنی و خروجی آن را ببینید.",

      "projects.badge": "پروژه‌های شاخص",
      "projects.heading": "محصولاتی که در دنیای واقعی اجرا شده‌اند",
      "projects.sub": "روی هر پروژه قرار بگیرید یا کلیک کنید تا پیش‌نمایش و جزئیات فنی آن را ببینید.",

      "exp.badge": "مهارت‌ها و مسیر حرفه‌ای",
      "exp.heading": "اکوسیستم فنی و مسیر رشد من",
      "exp.sub": "لایه‌های تکنولوژی از رابط کاربری تا فول‌استک و هوش مصنوعی، همراه با سوابق کاری و تحصیلی.",
      "exp.eduTitle": "تحصیلات آکادمیک",
      "exp.certTitle": "دوره‌ها و گواهینامه‌ها",

      "contact.badge": "شروع همکاری",
      "contact.heading": "بیایید پروژه بعدی را با هم بسازیم",
      "contact.sub": "برای سفارش وب‌سایت فول‌استک، اپلیکیشن، هوش مصنوعی یا تولید محتوای تصویری و ویدیویی پیام بگذارید.",
      "contact.nameLabel": "نام شما",
      "contact.namePh": "مثلاً: علی رضایی",
      "contact.infoLabel": "ایمیل یا شماره تماس",
      "contact.infoPh": "name@example.com / 09...",
      "contact.serviceLabel": "خدمت مورد نظر",
      "contact.msgLabel": "توضیحات پروژه یا پیام",
      "contact.msgPh": "کوتاه درباره ایده، زمان‌بندی یا نیازتان بنویسید...",
      "contact.submit": "ارسال درخواست",
      "contact.telegram": "پیام سریع در تلگرام",

      "footer.copy": "© ۱۴۰۵ امین دهنوی — سازنده دیجیتال",
      "footer.top": "بازگشت به بالا ↑",
      "cmd.placeholder": "جستجوی بخش، تغییر تم، کپی ایمیل..."
    },
    en: {
      "brand.name": "Amin Dehnavi",
      "brand.tag": "Digital Builder",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.services": "Services",
      "nav.projects": "Projects",
      "nav.experience": "Journey",
      "nav.contact": "Contact",
      "nav.themeLight": "Light",
      "nav.themeDark": "Dark",

      "hero.eyebrow": "Crafted in Code • Modern Digital Experiences",
      "hero.title": "Builder of Digital Worlds",
      "hero.name": "Amin Dehnavi",
      "hero.subtitle": "Digital Builder • Full-Stack Web Engineering, Mobile Apps & AI Integration",
      "hero.cta": "Discover Who I Am",
      "hero.scroll": "Scroll Down",

      "about.badge": "About Me",
      "about.heading": "Turning bold ideas into living, intelligent digital products",
      "about.lead": "I'm Amin Dehnavi — a Digital Builder crafting end-to-end Full-Stack web products and apps, from sleek React & Next.js interfaces to back-end APIs, databases, and real AI / LLM integration.",
      "about.body": "From large-scale enterprise portals and full-stack e-commerce platforms to cross-platform mobile apps with Capacitor, PWA, and Flutter — I care deeply about engineering craft, smooth motion, teamwork, and reliable delivery.",
      "about.cardName": "Amin Dehnavi",
      "about.cardRole": "Digital Builder • Full-Stack",
      "about.location": "Neyshabur, Khorasan Razavi",
      "about.statExp": "Years Experience",
      "about.statProj": "Flagship Builds",
      "about.statAward": "City & Province",
      "about.awardTitle": "Omid-e-Farda Festival Winner",
      "about.awardDesc": "1st place in Neyshabur & 3rd place in Khorasan Razavi with a Flutter Personal Finance app.",
      "about.edu1": "B.Sc. IT (UAST Neyshabur)",
      "about.edu2": "Associate Software (Montazeri Mashhad)",

      "services.badge": "Services & Architecture",
      "services.sub": "Select a service below to inspect its live architecture map, technical layers, and deliverables.",

      "projects.badge": "Featured Work",
      "projects.sub": "Hover or select any project to preview its architecture, scope, and technical details.",

      "exp.badge": "Stack & Journey",
      "exp.sub": "Technical layers from modern UI to Full-Stack & AI, alongside real-world experience and education.",
      "exp.eduTitle": "Education",
      "exp.certTitle": "Courses & Certificates",

      "contact.badge": "Let's Build Together",
      "contact.sub": "Reach out for Full-Stack web builds, mobile apps, AI integration, or visual & video content production.",
      "contact.nameLabel": "Your Name",
      "contact.namePh": "e.g. Alex Morgan",
      "contact.infoLabel": "Email or Phone",
      "contact.infoPh": "name@example.com / +98...",
      "contact.serviceLabel": "Interested Service",
      "contact.msgLabel": "Project Brief",
      "contact.msgPh": "Tell me briefly about your idea, timeline, or goals...",
      "contact.submit": "Send Inquiry",
      "contact.telegram": "Quick Chat on Telegram",

      "footer.copy": "© 2026 Amin Dehnavi — Digital Builder",
      "footer.top": "Back to Top ↑",
      "cmd.placeholder": "Jump to section, toggle theme, copy email..."
    }
  },

  servicesBlueprint: [
    {
      id: "fullstack",
      num: "01",
      fa: {
        title: "وب‌اپلیکیشن و سیستم‌های فول‌استک",
        short: "از رابط کاربری مدرن تا API، دیتابیس و پنل مدیریت",
        code: "BLUEPRINT 01 // FULL-STACK SYSTEM",
        badge: "مقیاس‌پذیر و سریع",
        summary: "طراحی و ساخت وب‌اپلیکیشن‌ها و سامانه‌های اختصاصی فول‌استک (مانند سامانه دهیار و عشایری) با معماری ماژولار، سرعت بارگذاری بالا و ارتباط امن با سرور.",
        layers: [
          { label: "لایه رابط کاربری (UI)", techs: ["React.js", "Next.js", "Tailwind / Shadcn"] },
          { label: "لایه منطق و ارتباطات", techs: ["RESTful APIs", "State Sync", "Auth & Roles"] },
          { label: "لایه داده و هسته محصول", techs: ["Database Design", "Admin Dashboard", "SEO & Speed"] }
        ],
        outcomes: ["سرعت و سئوی بالا", "کدنویسی تمیز و ماژولار", "آماده توسعه در آینده"],
        cta: "سفارش سیستم فول‌استک"
      },
      en: {
        title: "Full-Stack Web Applications",
        short: "End-to-end builds from sleek UI to APIs, data & admin portals",
        code: "BLUEPRINT 01 // FULL-STACK SYSTEM",
        badge: "Scalable Architecture",
        summary: "Engineering custom full-stack portals and web platforms (like Dehyar & Nomadic Systems) with modular components, strong performance, and clean server integration.",
        layers: [
          { label: "Interface Layer", techs: ["React.js", "Next.js", "Tailwind / Shadcn"] },
          { label: "Logic & API Layer", techs: ["RESTful APIs", "State Sync", "Auth & Roles"] },
          { label: "Data & Core Engine", techs: ["Database Design", "Admin Dashboard", "SEO & Speed"] }
        ],
        outcomes: ["High Speed & SEO", "Modular Clean Code", "Built to Scale"],
        cta: "Build Full-Stack System"
      }
    },
    {
      id: "ecommerce",
      num: "02",
      fa: {
        title: "فروشگاه اختصاصی + پنل فروشنده و ادمین",
        short: "پلتفرم‌های فروش B2C و عمده (B2B) بدون محدودیت قالب",
        code: "BLUEPRINT 02 // CUSTOM COMMERCE",
        badge: "فروشگاه‌ساز اختصاصی",
        summary: "پیاده‌سازی سیستم‌های فروشگاهی کامل مشابه صبابازار و امینی یدک؛ شامل ویترین سریع برای خریدار، پنل مجزای فروشندگان و داشبورد مدیریت جامع.",
        layers: [
          { label: "ویترین فروشگاه و تجربه خرید", techs: ["Fast Catalog", "Smart Filters", "Responsive UI"] },
          { label: "پنل‌های اختصاصی مدیریت", techs: ["Admin Panel", "Seller Portal", "Order Flow"] },
          { label: "یکپارچه‌سازی فروش", techs: ["API Sync", "Inventory Control", "Analytics"] }
        ],
        outcomes: ["پنل ادمین و فروشنده", "فیلتر سریع کالاها", "تجربه خرید روان در موبایل"],
        cta: "سفارش فروشگاه اختصاصی"
      },
      en: {
        title: "Custom E-Commerce & Vendor Portals",
        short: "Tailored B2C & B2B wholesale stores with Admin & Seller panels",
        code: "BLUEPRINT 02 // CUSTOM COMMERCE",
        badge: "Bespoke Commerce",
        summary: "Building end-to-end online stores similar to Sababazar & Amini Yadak — combining a fast storefront with dedicated Seller and Admin dashboards.",
        layers: [
          { label: "Storefront Experience", techs: ["Fast Catalog", "Smart Filters", "Responsive UI"] },
          { label: "Dedicated Control Panels", techs: ["Admin Panel", "Seller Portal", "Order Flow"] },
          { label: "Commerce Core", techs: ["API Sync", "Inventory Control", "Analytics"] }
        ],
        outcomes: ["Admin & Seller Panels", "Fast Product Search", "Mobile-First Checkout"],
        cta: "Build Custom Store"
      }
    },
    {
      id: "uiux",
      num: "03",
      fa: {
        title: "طراحی رابط کاربری مدرن و دیزاین سیستم",
        short: "رابط‌های خاص، انیمیشن‌های سبک و هویت بصری متمایز",
        code: "BLUEPRINT 03 // DESIGN SYSTEM",
        badge: "متفاوت و چشم‌نواز",
        summary: "تبدیل ایده یا طرح اولیه به رابط کاربری زنده و استاندارد با Tailwind، Shadcn، MUI و SCSS که روی هر صفحه‌نمایشی نرم، سریع و کاربرپسند باشد.",
        layers: [
          { label: "سیستم طراحی و توکن‌ها", techs: ["Tailwind CSS", "SCSS", "Design Tokens"] },
          { label: "کتابخانه کامپوننت", techs: ["Shadcn/ui", "MUI", "Accessible UI"] },
          { label: "حرکت و تعامل", techs: ["Micro-Interactions", "60fps CSS", "RTL & LTR"] }
        ],
        outcomes: ["طراحی غیرتکراری", "ریسپانسیو دقیق", "انیمیشن سبک و سریع"],
        cta: "طراحی رابط کاربری"
      },
      en: {
        title: "Modern UI & Design Systems",
        short: "Distinctive interfaces, smooth 60fps motion & clean component kits",
        code: "BLUEPRINT 03 // DESIGN SYSTEM",
        badge: "Craft & Motion",
        summary: "Turning concepts into crisp, responsive interfaces powered by Tailwind CSS, Shadcn/ui, MUI, and SCSS with natural motion and bilingual support.",
        layers: [
          { label: "Visual Tokens & Grid", techs: ["Tailwind CSS", "SCSS", "Design Tokens"] },
          { label: "Component Architecture", techs: ["Shadcn/ui", "MUI", "Accessible UI"] },
          { label: "Motion & Polish", techs: ["Micro-Interactions", "60fps CSS", "RTL & LTR"] }
        ],
        outcomes: ["Non-Generic UI", "Pixel Precision", "Lightweight Motion"],
        cta: "Craft My Interface"
      }
    },
    {
      id: "mobile",
      num: "04",
      fa: {
        title: "اپلیکیشن موبایل و وب‌اپ پیش‌رونده (PWA)",
        short: "ساخت اپلیکیشن اندروید/iOS با Capacitor، Flutter و PWA",
        code: "BLUEPRINT 04 // MOBILE & PWA",
        badge: "تجربه بومی موبایل",
        summary: "توسعه اپلیکیشن‌های موبایل سبک و روان (مانند اپلیکیشن برگزیده مدیریت مالی با Flutter) و تبدیل وب‌سایت‌ها به PWA قابل نصب روی گوشی.",
        layers: [
          { label: "تجربه موبایل و نیتیو", techs: ["Flutter", "Capacitor", "PWA Installable"] },
          { label: "امکانات دستگاه و کش", techs: ["Local Storage", "Offline Ready", "Fast Sync"] },
          { label: "رابط لمسی استاندارد", techs: ["Touch Gestures", "Smooth Nav", "Cross-Platform"] }
        ],
        outcomes: ["اجرا روی اندروید و iOS", "قابلیت نصب بدون استور (PWA)", "سرعت اجرای بالا"],
        cta: "ساخت اپلیکیشن موبایل"
      },
      en: {
        title: "Mobile Apps & Progressive Web Apps",
        short: "Cross-platform mobile apps via Capacitor, Flutter & installable PWAs",
        code: "BLUEPRINT 04 // MOBILE & PWA",
        badge: "Cross-Platform",
        summary: "Engineering smooth mobile apps (like my award-winning Flutter finance app) and turning web products into fast, installable PWAs.",
        layers: [
          { label: "Mobile & Native Bridge", techs: ["Flutter", "Capacitor", "PWA Installable"] },
          { label: "Device & Offline Layer", techs: ["Local Storage", "Offline Ready", "Fast Sync"] },
          { label: "Touch Experience", techs: ["Touch Gestures", "Smooth Nav", "Cross-Platform"] }
        ],
        outcomes: ["iOS & Android Ready", "Installable PWA", "Native-Like Speed"],
        cta: "Build Mobile App"
      }
    },
    {
      id: "ai",
      num: "05",
      fa: {
        title: "ادغام هوش مصنوعی و LLM در محصول",
        short: "اضافه کردن قابلیت‌های هوشمند، چت و Generative UI به سایت",
        code: "BLUEPRINT 05 // AI & LLM LAYER",
        badge: "هوشمندسازی واقعی",
        summary: "اتصال عملی API مدل‌های زبانی بزرگ (LLMs) به اپلیکیشن‌های Next.js و وب برای ساخت دستیارهای هوشمند، جستجو و تجربه کاربری پویا.",
        layers: [
          { label: "رابط هوشمند (Generative UI)", techs: ["Streaming UI", "Smart Prompts", "Context View"] },
          { label: "اتصال مدل‌های زبانی", techs: ["LLM API Integration", "Prompt Engineering", "Guardrails"] },
          { label: "یکپارچه‌سازی با محصول", techs: ["Next.js API", "Workflow Automation", "Analytics"] }
        ],
        outcomes: ["تجربه تعاملی هوشمند", "پاسخ‌دهی لحظه‌ای", "متصل به داده‌های شما"],
        cta: "هوشمندسازی محصول"
      },
      en: {
        title: "AI & LLM Product Integration",
        short: "Adding smart assistants, streaming responses & Generative UI to web apps",
        code: "BLUEPRINT 05 // AI & LLM LAYER",
        badge: "Applied AI",
        summary: "Practical integration of Large Language Model (LLM) APIs into Next.js and web products to power intelligent assistants and dynamic Generative UI.",
        layers: [
          { label: "Generative Interface", techs: ["Streaming UI", "Smart Prompts", "Context View"] },
          { label: "Model Orchestration", techs: ["LLM API Integration", "Prompt Engineering", "Guardrails"] },
          { label: "Product Connection", techs: ["Next.js API", "Workflow Automation", "Analytics"] }
        ],
        outcomes: ["Smart User Flows", "Streaming Responses", "Product-Aware AI"],
        cta: "Integrate AI Features"
      }
    }
  ],

  projectFilters: {
    fa: [
      { id: "all", label: "همه (۹)" },
      { id: "enterprise", label: "سازمانی" },
      { id: "ecommerce", label: "فروشگاهی" },
      { id: "mobile", label: "موبایل" },
      { id: "content", label: "تولید محتوا" }
    ],
    en: [
      { id: "all", label: "All (9)" },
      { id: "enterprise", label: "Enterprise" },
      { id: "ecommerce", label: "Commerce" },
      { id: "mobile", label: "Mobile" },
      { id: "content", label: "Content" }
    ]
  },

  projectsList: [
    {
      id: "dehyar",
      num: "01",
      cat: "enterprise",
      year: { fa: "۱۴۰۳ - ۱۴۰۴", en: "2024 - 2025" },
      slug: "dehyar.net",
      stack: ["React.js", "RESTful APIs", "State Management", "Enterprise UI"],
      link: "https://dehyar.net",
      fa: {
        title: "سامانه دهیار",
        org: "سازمان وزارت کشور",
        catLabel: "سامانه سازمانی ملی",
        desc: "سامانه جامع و کامل جهت مدیریت هوشمند شهرداری‌ها و دهیاری‌های کل کشور؛ طراحی و پیاده‌سازی ماژول‌های کلیدی با تمرکز بر فرم‌های دقیق اداری و عملکرد سریع.",
        highlights: [
          "توسعه بخش‌های جدید و ماژولار در مدیران دو",
          "همکاری مستقیم با مسئول فنی پروژه (آکادمی سون لرن)",
          "پیاده‌سازی رابط کاربری مدرن و بهینه برای کاربران سازمانی"
        ],
        mockCards: [
          { k: "مقیاس", v: "کل کشور" },
          { k: "ماژول‌ها", v: "مدیریت هوشمند" },
          { k: "وضعیت", v: "عملیاتی" }
        ]
      },
      en: {
        title: "Dehyar National Portal",
        org: "Ministry of Interior",
        catLabel: "National Enterprise",
        desc: "Comprehensive smart management platform for municipalities and rural councils nationwide — engineered for complex operational workflows and high reliability.",
        highlights: [
          "Built new modular front-end sections at Modiran Do",
          "Collaborated directly with senior technical lead (7Learn Academy)",
          "Delivered clean, fast enterprise UX across administrative flows"
        ],
        mockCards: [
          { k: "Scope", v: "Nationwide" },
          { k: "Modules", v: "Smart Admin" },
          { k: "Status", v: "Production" }
        ]
      }
    },
    {
      id: "ashayeri",
      num: "02",
      cat: "enterprise",
      year: { fa: "۱۴۰۳ - ۱۴۰۴", en: "2024 - 2025" },
      slug: "ashayeri.net",
      stack: ["React.js", "REST APIs", "Workflow UI", "Responsive"],
      link: "https://ashayeri.net",
      fa: {
        title: "سامانه عشایری",
        org: "سازمان امور عشایر استان ایلام",
        catLabel: "سامانه خدمات استانی",
        desc: "سامانه مدیریت تخصیص و ارائه خدمات الکترونیک به عشایر استان ایلام با جریان کاربری شفاف، ثبت درخواست‌ها و گزارش‌گیری سریع.",
        highlights: [
          "طراحی و توسعه بخش‌های جدید پروژه عشایری",
          "یکپارچه‌سازی کامل با سرویس‌های سمت سرور",
          "رابط کاربری ساده و دقیق برای کارشناسان سازمان"
        ],
        mockCards: [
          { k: "پوشش", v: "استان ایلام" },
          { k: "کاربرد", v: "تخصیص خدمات" },
          { k: "وضعیت", v: "عملیاتی" }
        ]
      },
      en: {
        title: "Nomadic Affairs System",
        org: "Ilam Nomadic Affairs Org",
        catLabel: "Provincial Portal",
        desc: "Electronic service delivery and resource allocation management portal for Ilam Province, enabling streamlined request tracking and reporting.",
        highlights: [
          "Designed & built new operational modules",
          "Seamless integration with back-end REST services",
          "Clear, accessible workflow UI for agency staff"
        ],
        mockCards: [
          { k: "Region", v: "Ilam Prov." },
          { k: "Focus", v: "Resource Flow" },
          { k: "Status", v: "Production" }
        ]
      }
    },
    {
      id: "sababazar",
      num: "03",
      cat: "ecommerce",
      year: { fa: "۱۴۰۵", en: "2026" },
      slug: "sababazar.com",
      stack: ["React / Next.js", "Tailwind CSS", "B2B Catalog", "Mobile-First"],
      link: "https://sababazar.com",
      fa: {
        title: "صبابازار",
        org: "شرکت صباتجارت خاتم خراسان",
        catLabel: "فروشگاه عمده (B2B)",
        desc: "سامانه فروش عمده محصولات شرکت صباتجارت تحت برند صبابازار؛ طراحی اختصاصی برای جستجوی سریع کالاها، ثبت سفارش عمده و نمایش روان روی موبایل.",
        highlights: [
          "طراحی اختصاصی متناسب با خرید عمده و B2B",
          "فیلتر و دسته‌بندی سریع سبد محصولات",
          "بهینه‌سازی سرعت بارگذاری و تجربه موبایل"
        ],
        mockCards: [
          { k: "مدل فروش", v: "عمده B2B" },
          { k: "تجربه", v: "سفارش سریع" },
          { k: "برند", v: "صباتجارت" }
        ]
      },
      en: {
        title: "Sababazar Wholesale",
        org: "Saba Tejarat Khatam Khorasan",
        catLabel: "B2B E-Commerce",
        desc: "Wholesale distribution and bulk ordering platform under the Sababazar brand — engineered for rapid catalog browsing and responsive ordering.",
        highlights: [
          "Tailored B2B bulk ordering experience",
          "Fast category filtering & product discovery",
          "Mobile-first responsive performance"
        ],
        mockCards: [
          { k: "Model", v: "B2B Wholesale" },
          { k: "UX", v: "Bulk Ordering" },
          { k: "Brand", v: "Saba Tejarat" }
        ]
      }
    },
    {
      id: "amini-yadak",
      num: "04",
      cat: "ecommerce",
      year: { fa: "۱۴۰۵", en: "2026" },
      slug: "amini-yadak / marketplace-panels",
      stack: ["React.js", "Tailwind / Shadcn", "Admin Panel", "Seller Panel"],
      link: "",
      fa: {
        title: "امینی یدک",
        org: "فروشگاه آنلاین لوازم یدکی",
        catLabel: "فروشگاه چندپنلی اختصاصی",
        desc: "سامانه فروشگاهی کامل و اختصاصی لوازم یدکی همراه با ویترین مشتری، پنل اختصاصی فروشنده و پنل جامع ادمین برای مدیریت کامل کالاها و سفارش‌ها.",
        highlights: [
          "پنل ادمین و پنل فروشنده مجزا و کامل",
          "جستجو و فیلتر تخصصی قطعات خودرو",
          "رابط کاربری مدرن با ساختار ماژولار"
        ],
        mockCards: [
          { k: "پنل‌ها", v: "ادمین + فروشنده" },
          { k: "حوزه", v: "لوازم یدکی" },
          { k: "معماری", v: "اختصاصی" }
        ]
      },
      en: {
        title: "Amini Yadak Store",
        org: "Auto Parts Marketplace",
        catLabel: "Multi-Panel Commerce",
        desc: "Full custom auto-parts online marketplace complete with customer storefront, dedicated Seller portal, and comprehensive Admin dashboard.",
        highlights: [
          "Dedicated Admin & Seller control panels",
          "Targeted spare-parts search & filtering",
          "Modern, scalable component architecture"
        ],
        mockCards: [
          { k: "Portals", v: "Admin + Seller" },
          { k: "Domain", v: "Auto Parts" },
          { k: "Build", v: "Custom" }
        ]
      }
    },
    {
      id: "sabatejarat",
      num: "05",
      cat: "ecommerce",
      year: { fa: "۱۴۰۴", en: "2025" },
      slug: "sabatejarat.co / corporate-sales",
      stack: ["Modern UI", "Tailwind CSS", "JavaScript", "Product Catalog"],
      link: "",
      fa: {
        title: "صباتجارت",
        org: "شرکت صباتجارت خاتم خراسان",
        catLabel: "شرکتی و فروش",
        desc: "سامانه فروش و معرفی شرکت و محصولات با طراحی حرفه‌ای، ساختار منظم و رابط کاربری مدرن برای نمایش اعتبار برند و سبد کالاها.",
        highlights: [
          "طراحی حرفه‌ای هویت دیجیتال شرکت",
          "صفحات معرفی و فروش مستقیم محصولات",
          "سرعت و خوانایی بالا در تمام دستگاه‌ها"
        ],
        mockCards: [
          { k: "تمرکز", v: "معرفی + فروش" },
          { k: "کارفرما", v: "خاتم خراسان" },
          { k: "رابط", v: "مدرن" }
        ]
      },
      en: {
        title: "Saba Tejarat Portal",
        org: "Saba Tejarat Khatam Khorasan",
        catLabel: "Corporate & Sales",
        desc: "Corporate showcase and product sales platform featuring clean visual hierarchy, brand authority, and modern product presentation.",
        highlights: [
          "Cohesive corporate digital presence",
          "Integrated product showcase & sales flow",
          "High loading speed across devices"
        ],
        mockCards: [
          { k: "Focus", v: "Brand + Sales" },
          { k: "Client", v: "Saba Tejarat" },
          { k: "UI", v: "Modern" }
        ]
      }
    },
    {
      id: "finance-flutter",
      num: "06",
      cat: "mobile",
      year: { fa: "۱۴۰۲", en: "2023" },
      slug: "github.com/amindehnavi2005 / flutter-finance",
      stack: ["Flutter", "Dart", "Mobile UI", "Award Winner"],
      link: "https://github.com/amindehnavi2005",
      fa: {
        title: "اپلیکیشن مدیریت مالی (Flutter)",
        org: "رتبه اول نیشابور — رتبه سوم استان",
        catLabel: "اپلیکیشن موبایل برگزیده",
        desc: "اپلیکیشن مدیریت مالی شخصی ساخته شده با Flutter برای ثبت، دسته‌بندی و تحلیل هزینه‌ها؛ برنده رتبه اول شهرستان نیشابور و رتبه سوم استان خراسان رضوی در جشنواره امید فردا.",
        highlights: [
          "کسب رتبه اول نیشابور و سوم استان خراسان رضوی",
          "ساخت کامل با Flutter و طراحی رابط موبایل روان",
          "سورس‌کد منتشرشده در GitHub"
        ],
        mockCards: [
          { k: "تکنولوژی", v: "Flutter" },
          { k: "نیشابور", v: "رتبه اول" },
          { k: "خراسان رضوی", v: "رتبه سوم" }
        ]
      },
      en: {
        title: "Personal Finance App (Flutter)",
        org: "1st Neyshabur • 3rd Khorasan Razavi",
        catLabel: "Award-Winning Mobile",
        desc: "Cross-platform Flutter app for expense tracking and personal finance analytics — awarded 1st in Neyshabur and 3rd statewide at Omid-e-Farda Festival.",
        highlights: [
          "1st place Neyshabur & 3rd place Khorasan Razavi",
          "Built end-to-end with Flutter & fluid mobile UX",
          "Source available on GitHub"
        ],
        mockCards: [
          { k: "Stack", v: "Flutter" },
          { k: "City", v: "1st Place" },
          { k: "Province", v: "3rd Place" }
        ]
      }
    },
    {
      id: "content-boress",
      num: "07",
      cat: "content",
      year: { fa: "تولید محتوا", en: "Content" },
      slug: "instagram.com/boress_ir",
      stack: ["تولید محتوا ویدیویی", "محتوای تصویری", "Instagram Reels"],
      stackEn: ["Video Production", "Visual Content", "Instagram Reels"],
      link: "https://instagram.com/boress_ir",
      fa: {
        title: "تولید محتوا — پیج Boress",
        org: "اینستاگرام @boress_ir",
        catLabel: "تولید محتوای تصویری و ویدیویی",
        desc: "ایده‌پردازی، تولید و تدوین محتوای تصویری و ویدیویی جذاب متناسب با هویت پیج @boress_ir در اینستاگرام.",
        highlights: [
          "تولید محتوای ویدیویی و بصری تخصصی",
          "ریتم تدوین سریع و جذاب برای تعامل بیشتر",
          "مشاهده مستقیم پیج در اینستاگرام"
        ],
        mockCards: [
          { k: "پلتفرم", v: "Instagram" },
          { k: "آیدی", v: "@boress_ir" },
          { k: "فرمت", v: "ویدیو و تصویر" }
        ]
      },
      en: {
        title: "Content Production — Boress",
        org: "Instagram @boress_ir",
        catLabel: "Visual & Video Content",
        desc: "Creative direction, video production, and visual content editing tailored for the @boress_ir Instagram audience.",
        highlights: [
          "End-to-end visual & video content creation",
          "Engaging pacing optimized for social retention",
          "Live showcase on Instagram"
        ],
        mockCards: [
          { k: "Platform", v: "Instagram" },
          { k: "Handle", v: "@boress_ir" },
          { k: "Format", v: "Video & Visual" }
        ]
      }
    },
    {
      id: "content-esteghlal",
      num: "08",
      cat: "content",
      year: { fa: "تولید محتوا", en: "Content" },
      slug: "instagram.com/esteghlal.persiangulf",
      stack: ["محتوای ورزشی", "تدوین ویدیو", "طراحی کاور و پست"],
      stackEn: ["Sports Content", "Video Editing", "Visual Graphics"],
      link: "https://instagram.com/esteghlal.persiangulf",
      fa: {
        title: "تولید محتوا — استقلال خلیج فارس",
        org: "اینستاگرام @esteghlal.persiangulf",
        catLabel: "تولید محتوای تصویری و ویدیویی",
        desc: "تولید محتوای تصویری، کاورهای گرافیکی و ویدیوهای پرانرژی برای مخاطبان ورزشی در پیج @esteghlal.persiangulf.",
        highlights: [
          "طراحی پست‌ها و کاورهای تصویری حرفه‌ای",
          "تولید و تدوین ریلز و ویدیوهای خبری/هیجانی",
          "حفظ هویت بصری منسجم در صفحه"
        ],
        mockCards: [
          { k: "پلتفرم", v: "Instagram" },
          { k: "حوزه", v: "محتوای ورزشی" },
          { k: "فرمت", v: "ریلز و گرافیک" }
        ]
      },
      en: {
        title: "Content Production — Esteghlal PG",
        org: "Instagram @esteghlal.persiangulf",
        catLabel: "Visual & Video Content",
        desc: "High-energy sports video reels, motion edits, and graphic visual posts crafted for @esteghlal.persiangulf.",
        highlights: [
          "Custom visual posts and cover graphics",
          "Dynamic video editing for sports reels",
          "Consistent visual identity across posts"
        ],
        mockCards: [
          { k: "Platform", v: "Instagram" },
          { k: "Niche", v: "Sports Media" },
          { k: "Format", v: "Reels & Visuals" }
        ]
      }
    },
    {
      id: "content-personal",
      num: "09",
      cat: "content",
      year: { fa: "تولید محتوا", en: "Content" },
      slug: "instagram.com/mr.amindehnavi",
      stack: ["برند شخصی", "تولید ویدیو", "محتوای تصویری"],
      stackEn: ["Personal Brand", "Video Production", "Visual Content"],
      link: "https://instagram.com/mr.amindehnavi",
      fa: {
        title: "صفحه شخصی — آقای امین دهنوی",
        org: "اینستاگرام @mr.amindehnavi",
        catLabel: "تولید محتوا و برند شخصی",
        desc: "تولید محتوای ویدیویی و تصویری در صفحه شخصی @mr.amindehnavi؛ روایت تجربه ساخت محصولات دیجیتال، تکنولوژی و خلاقیت بصری.",
        highlights: [
          "تولید محتوای تخصصی دنیای دیجیتال و برنامه‌نویسی",
          "اجرا، تصویربرداری و تدوین محتوای شخصی",
          "ارتباط مستقیم با مخاطبان در اینستاگرام"
        ],
        mockCards: [
          { k: "پلتفرم", v: "Instagram" },
          { k: "آیدی", v: "@mr.amindehnavi" },
          { k: "سبک", v: "برند شخصی" }
        ]
      },
      en: {
        title: "Personal Brand — @mr.amindehnavi",
        org: "Instagram @mr.amindehnavi",
        catLabel: "Visual & Video Content",
        desc: "Personal visual and video content channel sharing insights on digital building, modern tech, and creative workflows.",
        highlights: [
          "Tech & digital creation video storytelling",
          "Scripting, filming, and post-production",
          "Direct community presence on Instagram"
        ],
        mockCards: [
          { k: "Platform", v: "Instagram" },
          { k: "Handle", v: "@mr.amindehnavi" },
          { k: "Style", v: "Personal Brand" }
        ]
      }
    }
  ],

  stackLayers: [
    {
      id: "ui-layer",
      num: "01",
      tag: "UI & DESIGN",
      fa: {
        title: "لایه رابط کاربری و تجربه",
        desc: "طراحی رابط‌های مدرن، سیستم‌های طراحی و استایل‌دهی دقیق و ریسپانسیو."
      },
      en: {
        title: "Interface & Visual Systems",
        desc: "Crafting modern UIs, design systems, and responsive component styling."
      },
      skills: ["React.js", "Next.js", "Vue.js", "Tailwind CSS", "Shadcn/ui", "MUI", "SCSS", "HTML5 / CSS3", "Bootstrap / DaisyUI", "Photoshop"]
    },
    {
      id: "fullstack-layer",
      num: "02",
      tag: "FULL-STACK",
      fa: {
        title: "لایه فول‌استک، API و منطق",
        desc: "ساخت وب‌اپلیکیشن‌های کامل، مدیریت وضعیت، پنل‌های ادمین/فروشنده و ارتباط با سرور."
      },
      en: {
        title: "Full-Stack, APIs & Logic",
        desc: "End-to-end web apps, state sync, Admin/Seller panels, and server APIs."
      },
      skills: ["JavaScript (ES6+)", "TypeScript", "State Management", "Redux / Zustand", "RESTful APIs", "Full-Stack Web", "Git / GitHub"]
    },
    {
      id: "mobile-layer",
      num: "03",
      tag: "MOBILE & PWA",
      fa: {
        title: "لایه موبایل و چندسکویی",
        desc: "توسعه اپلیکیشن‌های موبایل سبک و وب‌اپلیکیشن‌های پیش‌رونده قابل نصب."
      },
      en: {
        title: "Mobile & Cross-Platform",
        desc: "Engineering fluid mobile apps and installable progressive web apps."
      },
      skills: ["Capacitor", "PWA", "Flutter", "Dart", "Cross-Platform UI"]
    },
    {
      id: "ai-layer",
      num: "04",
      tag: "AI & CONTENT",
      fa: {
        title: "هوش مصنوعی و تولید محتوا",
        desc: "اتصال API مدل‌های زبانی بزرگ، Generative UI و تولید محتوای تصویری و ویدیویی."
      },
      en: {
        title: "AI & Content Production",
        desc: "LLM APIs, Generative UI workflows, and visual & video content creation."
      },
      skills: ["LLM API Integration", "Generative UI", "Prompt Engineering", "Image/Video Gen", "تولید محتوای تصویری", "تولید محتوای ویدیویی", "AI-Assisted Coding"],
      skillsEn: ["LLM API Integration", "Generative UI", "Prompt Engineering", "Image/Video Gen", "Visual Content", "Video Production", "AI-Assisted Coding"]
    }
  ],

  experiences: [
    {
      fa: {
        period: "فروردین ۱۴۰۴ — اکنون",
        role: "سازنده دیجیتال و توسعه‌دهنده وب",
        company: "تیم آرتیستون (Artiston Team)",
        bullets: [
          "ادغام هوش مصنوعی: پیاده‌سازی و اتصال APIهای مدل‌های زبانی بزرگ (LLMs) به اپلیکیشن‌های Next.js برای ایجاد فیچرهای هوشمند و تعاملی.",
          "توسعه محصول: همکاری نزدیک با تیم‌های طراحی و بک‌اند برای ارائه راهکارهای نوین UI/UX و بهینه‌سازی عملکرد اپلیکیشن‌ها."
        ]
      },
      en: {
        period: "Mar 2025 — Present",
        role: "Digital Builder & Web Engineer",
        company: "Artiston Team",
        bullets: [
          "AI Integration: Implementing and connecting Large Language Model (LLM) APIs into Next.js applications for smart interactive features.",
          "Product Engineering: Close collaboration with design and back-end teams on modern UI/UX solutions and app performance."
        ]
      }
    },
    {
      fa: {
        period: "فروردین ۱۴۰۴ — بهمن ۱۴۰۴",
        role: "طراح و برنامه‌نویس سامانه‌های وب",
        company: "مدیران دو | مشهد",
        bullets: [
          "طراحی و توسعه بخش‌های جدید پروژه دهیاری",
          "طراحی و توسعه بخش‌های جدید پروژه عشایری",
          "توسعه اپلیکیشن تیک (مدیریت برخط و هوشمند مدارس)"
        ]
      },
      en: {
        period: "Mar 2025 — Feb 2026",
        role: "Web Designer & Developer",
        company: "Modiran Do | Mashhad",
        bullets: [
          "Designed and developed new modules for the Dehyari national portal",
          "Designed and developed new modules for the Nomadic Affairs platform",
          "Developed the Tik application (smart online school management)"
        ]
      }
    },
    {
      fa: {
        period: "شهریور ۱۴۰۳ — اسفند ۱۴۰۳",
        role: "برنامه‌نویس وب",
        company: "مدیران دو | همکاری با برنامه‌نویس ارشد",
        bullets: [
          "همکاری با برنامه‌نویس مطرح آکادمی سون لرن (مسئول فنی پروژه)",
          "توسعه بخش وب پروژه اداره امور عشایر سازمان عشایری استان ایلام",
          "توسعه بخش وب پروژه سازمانی دهیاری‌ها و شهرداری‌های وزارت کشور",
          "پیاده‌سازی رابط کاربری مدرن و بهینه"
        ]
      },
      en: {
        period: "Aug 2024 — Mar 2025",
        role: "Web Developer",
        company: "Modiran Do | Senior Collaboration",
        bullets: [
          "Collaborated with a prominent 7Learn Academy engineer (Project Tech Lead)",
          "Built web modules for Ilam Province Nomadic Affairs Organization",
          "Built web modules for Ministry of Interior Municipalities & Rural Councils portal",
          "Implemented modern, performance-optimized user interfaces"
        ]
      }
    },
    {
      fa: {
        period: "فروردین ۱۴۰۱ — مهر ۱۴۰۱",
        role: "کارآموز توسعه وب",
        company: "شرکت رایان سرو داده افزا | نیشابور، خراسان رضوی",
        bullets: [
          "آموزش و پیاده‌سازی HTML / CSS",
          "آموزش Bootstrap و JavaScript",
          "آشنایی با فرآیندهای کاری و بیزنس انجین"
        ]
      },
      en: {
        period: "Mar 2022 — Oct 2022",
        role: "Web Development Intern",
        company: "Rayan Sarv Dadeh Afza | Neyshabur",
        bullets: [
          "Trained and practiced semantic HTML & CSS layouts",
          "Learned Bootstrap and JavaScript fundamentals",
          "Gained familiarity with enterprise workflows and business engines"
        ]
      }
    }
  ],

  education: [
    {
      fa: {
        degree: "کارشناسی فناوری اطلاعات (IT)",
        school: "دانشکده علمی کاربردی نیشابور",
        period: "۱۴۰۵ — اکنون"
      },
      en: {
        degree: "B.Sc. in Information Technology (IT)",
        school: "UAST Neyshabur",
        period: "2026 — Present"
      }
    },
    {
      fa: {
        degree: "کاردانی نرم‌افزار",
        school: "دانشگاه شهید محمد منتظری مشهد (دانشکده فنی شماره ۱)",
        period: "۱۴۰۲ — ۱۴۰۴"
      },
      en: {
        degree: "Associate Degree in Software",
        school: "Shahid Montazeri University, Mashhad",
        period: "2023 — 2025"
      }
    }
  ],

  certificates: [
    {
      fa: { title: "دوره جامع فلاتر", org: "راکت", year: "۱۴۰۲" },
      en: { title: "Comprehensive Flutter Course", org: "Roocket", year: "2023" }
    },
    {
      fa: { title: "جاوااسکریپت از صفر تا قهرمان", org: "سبزلرن", year: "۱۴۰۱" },
      en: { title: "JavaScript Zero to Hero", org: "Sabzlearn", year: "2022" }
    }
  ],

  aboutPillars: [
    {
      id: "ui",
      fa: {
        tab: "محصولات فول‌استک و وب",
        title: "از رابط کاربری مدرن تا معماری کامل وب",
        desc: "ساخت سامانه‌های سازمانی و فروشگاه‌های اختصاصی فول‌استک مثل سامانه دهیار، عشایری، صبابازار و امینی یدک با تمرکز بر سرعت، امنیت، سئو و تجربه کاربری دقیق.",
        tags: ["React.js", "Next.js", "Full-Stack", "Tailwind", "Shadcn/ui"]
      },
      en: {
        tab: "Full-Stack & Web Craft",
        title: "From Modern Interfaces to Full-Stack Architecture",
        desc: "Built enterprise portals and custom full-stack stores including Dehyar, Nomadic Affairs, Sababazar, and Amini Yadak with focus on speed, scalability, and clean UX.",
        tags: ["React.js", "Next.js", "Full-Stack", "Tailwind", "Shadcn/ui"]
      }
    },
    {
      id: "ai",
      fa: {
        tab: "هوش مصنوعی (LLM)",
        title: "ادغام مدل‌های زبانی در محصولات وب",
        desc: "تجربه عملی در تیم آرتیستون برای اتصال APIهای LLM به اپلیکیشن‌های Next.js، ساخت فیچرهای تعاملی هوشمند و Generative UI.",
        tags: ["LLM API Integration", "Generative UI", "Prompt Engineering"]
      },
      en: {
        tab: "AI & LLMs",
        title: "Bringing Intelligence Into Web Products",
        desc: "Hands-on work at Artiston Team connecting Large Language Model APIs to Next.js apps to power Generative UI and interactive AI features.",
        tags: ["LLM API Integration", "Generative UI", "Prompt Engineering"]
      }
    },
    {
      id: "mobile",
      fa: {
        tab: "موبایل و PWA",
        title: "تجربه روان روی موبایل و دسکتاپ",
        desc: "توسعه اپلیکیشن‌های موبایل و وب‌اپ پیش‌رونده با Capacitor، PWA و Flutter؛ برنده رتبه اول نیشابور و سوم استان با اپ مدیریت مالی.",
        tags: ["Capacitor", "PWA", "Flutter", "TypeScript"]
      },
      en: {
        tab: "Mobile & PWA",
        title: "Seamless Across Mobile & Web",
        desc: "Building cross-platform mobile apps and PWAs with Capacitor & Flutter — awarded 1st in Neyshabur & 3rd in Khorasan Razavi for a Flutter finance app.",
        tags: ["Capacitor", "PWA", "Flutter", "TypeScript"]
      }
    }
  ],

  contactChannels: [
    {
      faLabel: "ایمیل (کلیک برای کپی)",
      enLabel: "Email (Click to copy)",
      value: "amin1384dehnavi@gmail.com",
      copy: true,
      href: "mailto:amin1384dehnavi@gmail.com",
      span2: true
    },
    {
      faLabel: "شماره تماس (کلیک برای کپی)",
      enLabel: "Phone (Click to copy)",
      value: "09013260388",
      copy: true,
      href: "tel:09013260388",
      span2: false
    },
    {
      faLabel: "تلگرام",
      enLabel: "Telegram",
      value: "@amindehnavi1384",
      copy: false,
      href: "https://t.me/amindehnavi1384",
      span2: false
    },
    {
      faLabel: "گیت‌هاب",
      enLabel: "GitHub",
      value: "github.com/amindehnavi2005",
      copy: false,
      href: "https://github.com/amindehnavi2005",
      span2: false
    },
    {
      faLabel: "لینکدین",
      enLabel: "LinkedIn",
      value: "linkedin.com/in/amin-dehnavi",
      copy: false,
      href: "https://www.linkedin.com/in/amin-dehnavi",
      span2: false
    },
    {
      faLabel: "اینستاگرام شخصی (تولید محتوا)",
      enLabel: "Instagram (Content)",
      value: "@mr.amindehnavi",
      copy: false,
      href: "https://instagram.com/mr.amindehnavi",
      span2: false
    },
    {
      faLabel: "موقعیت",
      enLabel: "Location",
      value: "Neyshabur, Khorasan Razavi",
      faValue: "نیشابور، خراسان رضوی",
      copy: false,
      href: "",
      span2: false
    }
  ]
};
