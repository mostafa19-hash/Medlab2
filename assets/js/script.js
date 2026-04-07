'use strict';

/**
 * add event listener on multiple elements
 */
const addEventOnElements = function (elements, eventType, callback) {
  for (let i = 0, len = elements.length; i < len; i++) {
    elements[i].addEventListener(eventType, callback);
  }
}

/**
 * PRELOADER
 */
const preloader = document.querySelector("[data-preloader]");
window.addEventListener("load", function () {
  preloader.classList.add("loaded");
  document.body.classList.add("loaded");
});

/**
 * MOBILE NAVBAR
 */
const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const overlay = document.querySelector("[data-overlay]");

const toggleNav = function () {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("nav-active");
}

addEventOnElements(navTogglers, "click", toggleNav);

/**
 * HEADER & BACK TOP BTN
 */
const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

const activeElementOnScroll = function () {
  if (window.scrollY > 100) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
}

window.addEventListener("scroll", activeElementOnScroll);

/**
 * SCROLL REVEAL
 */
const revealElements = document.querySelectorAll("[data-reveal]");

const revealElementOnScroll = function () {
  for (let i = 0, len = revealElements.length; i < len; i++) {
    if (revealElements[i].getBoundingClientRect().top < window.innerHeight / 1.15) {
      revealElements[i].classList.add("revealed");
    } else {
      revealElements[i].classList.remove("revealed");
    }
  }
}

window.addEventListener("scroll", revealElementOnScroll);
window.addEventListener("load", revealElementOnScroll);

/**
 * ABOUT SECTION TABS
 */
const tabBtns = document.querySelectorAll(".tab-btn");
const tabText = document.querySelector(".tab-text");

const tabContents = [
  "To be the leading and most trusted healthcare provider in the region, recognized for excellence in patient care and medical innovation.",
  "Our mission is to provide compassionate and comprehensive care to patients, ensuring their well-being and fostering a healthier community.",
  "We focus on innovation, efficiency, and strategic growth to continuously improve our services and stay ahead in medical advancements."
];

addEventOnElements(tabBtns, "click", function (e) {
  const btn = e.currentTarget;
  tabBtns.forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  const index = Array.from(tabBtns).indexOf(btn);
  tabText.textContent = tabContents[index];
});

/**
 * LANGUAGE TOGGLE
 */
const langToggle = document.getElementById('lang-toggle');
let currentLang = 'en';

const translations = {
  en: {
    // Navbar
    "nav-home": "Home",
    "nav-about": "About",
    "nav-services": "Services",
    "nav-blog": "Blog",
    "nav-contact": "Contact",
    "btn-appointment":"Make Appointment",
    // Hero
    "hero-subtitle": "Welcome To Medlab",
    "hero-title": "Find Nearest<br>Doctor.",
    "hero-card-text": "Search doctors. clinics. hospitals. etc.",
    "btn-find-now": "Find Now",
    // Services
    "service-psychiatry": "Psychiatry",
    "service-psychiatry-text": "Specialized mental health care in a safe, private environment",
    "service-gynecology": "Gynecology",
    "service-gynecology-text": "Comprehensive medical care for women's health at all stages",
    "service-pulmonology": "Pulmonology",
    "service-pulmonology-text": "Advanced diagnosis and treatment for all respiratory issues",
    "service-orthopedics": "Orthopedics",
    "service-orthopedics-text": "Effective solutions for joint and bone pain to restore mobility",
    "service-psychiatry-readmore": "Read more about Psychiatry",
    "service-gynecology-readmore": "Read more about Gynecology",
    "service-pulmonology-readmore": "Read more about Pulmonology",
    "service-orthopedics-readmore": "Read more about Orthopedics",
    // About
    "about-subtitle": "About Us",
    "about-title": "Experienced Workers",
    "about-text": "We are committed to providing the highest standards of healthcare through a distinguished medical team and the latest therapeutic technologies.",
    // Tabs
    "tab-0": tabContents[0],
    "tab-1": tabContents[1],
    "tab-2": tabContents[2],
    "tab-btn-0": "Vision",
    "tab-btn-1": "Mission",
    "tab-btn-2": "Strategy",
    // Appointment
    "appointment-btn": "Make Appointment",
    // Blog
    "blog-title": "Latest News",
    "blog-subtitle": "Check our recent updates",
    // Contact
    "contact-title": "Contact Us",
    "contact-subtitle": "We are here to help you",
    // Footer
    "footer-text": "All rights reserved © 2026",
        "about-subtitle": "About Us",
    "about-title": "Experienced Workers",
    "about-text": "We are committed to providing the highest standards of healthcare through a distinguished medical team and the latest therapeutic technologies.",
    "tab-btn-0": "Vision",
    "tab-btn-1": "Mission",
    "tab-btn-2": "Strategy",
    "tab-0": "To be the leading and most trusted healthcare provider in the region, recognized for excellence in patient care and medical innovation.",
    "about-item-0": "24/7 Emergency Care",
    "about-item-1": "Advanced Medical Facilities",
    "about-item-2": "Expert Medical Team",
    "about-item-3": "Patient-Centered Approach",

    // Services / Listing
    "listing-subtitle": "Doctors Listing",
    "listing-title": "Browse by specialist",
    "service-1-title": "Psychiatry",
    "service-1-text": "Mental Health",
    "service-1-alt": "Psychiatry icon",
    "service-2-title": "Gynecology",
    "service-2-text": "Women's Care",
    "service-2-alt": "Gynecology icon",
    "service-3-title": "Pulmonology",
    "service-3-text": "Chest Care",
    "service-3-alt": "Pulmonology icon",
    "service-4-title": "Orthopedics",
    "service-4-text": "Bone Health",
    "service-4-alt": "Orthopedics icon",
    "service-5-title": "Pediatrics",
    "service-5-text": "Kids' Health",
    "service-5-alt": "Pediatrics icon",
    "service-6-title": "Cardiology",
    "service-6-text": "Heart Health",
    "service-6-alt": "Cardiology icon",
      "blog-subtitle": "News & Article",
  "blog-title": "Latest Articles",
  "blog-admin": "By Admin",
  "blog-category": "Specialist",
  "blog-readmore": "Read More",

  "blog-1-title": "Could intermittent fasting reduce stomach cancer",
  "blog-1-date": "30 March, 2026",
  "blog-1-text": "Research shows that intermittent fasting effectively improves health and boosts immunity. This simple lifestyle change helps in cellular repair and promotes long-term body wellness and heart health.",

  "blog-2-title": "Give children more autonomy during the pandemic",
  "blog-2-date": "25 March, 2026",
  "blog-2-text": "Empowering children to make their own choices builds confidence and mental resilience. Specialists recommend a supportive environment to ensure healthy emotional growth and strong future foundations.",

  "blog-3-title": "How do binge eating and drinking impact the liver?",
  "blog-3-date": "23 March, 2026",
  "blog-3-text": "Excessive consumption of processed foods can lead to significant fat accumulation in the liver. Adopting a balanced diet and regular exercise is crucial for preventing damage and restoring vital functions.",
    "footer-logo-alt": "Medlab home",
  // "footer-main-email": "Main Email : <a href='mailto:contact@website.com'>contact@website.com</a>",
  // "footer-inquiries": "Inquiries : <a href='mailto:Info@mail.com'>Info@mail.com</a>",
  // "footer-office-tel": "Office Telephone : <a href='tel:01012345678'>01012345678</a>",
  // "footer-mobile": "Mobile : <a href='tel:031234567'>03 1234567</a>",
  "footer-about-us": "About Us",
  "footer-about-text": "Top-tier healthcare through expert teams and advanced technology",
  "footer-address": "Egypt, Alexandria <br> Victoria 51 street",
  "footer-services": "Services",
  "footer-service-conditions": "Conditions",
  "footer-service-listing": "Listing",
  "footer-service-how-it-works": "How It Works",
  "footer-service-what-we-offer": "What We Offer",
  "footer-service-latest-news": "Latest News",
  "footer-service-contact-us": "Contact Us",
  "footer-useful-links": "Useful Links",
  "footer-link-conditions": "Conditions",
  "footer-link-terms": "Terms of Use",
  "footer-link-our-services": "Our Services",
  "footer-link-join-doctor": "Join as a Doctor",
  "footer-link-new-guests": "New Guests List",
  "footer-link-team-list": "The Team List",
  "footer-subscribe": "Subscribe",
  "footer-subscribe-placeholder": "Email",
  "footer-subscribe-btn": "Subscribe",
  "footer-subscribe-text": "Get the latest updates via email. Any time you may unsubscribe",
  "footer-copyright": "&copy; Medlab 2026 | This Website Designed By Mostafa Abdelkader",
  },
  ar: {
    "nav-home": "الرئيسية",
    "nav-about": "من نحن",
    "nav-services": "الخدمات",
    "nav-blog": "المدونة",
    "nav-contact": "تواصل معنا",
    "btn-appointment":"احجز موعد",
    "hero-subtitle": "مرحبًا بكم في ميدلاب",
    "hero-title": "اعثر على أقرب<br>طبيب.",
    "hero-card-text": "ابحث عن الأطباء والعيادات والمستشفيات وما إلى ذلك.",
    "btn-find-now": "ابحث الآن",
    "service-psychiatry": "الطب النفسي",
    "service-psychiatry-text": "رعاية الصحة النفسية المتخصصة في بيئة آمنة وخاصة",
    "service-gynecology": "أمراض النساء",
    "service-gynecology-text": "رعاية طبية شاملة لصحة المرأة في جميع المراحل",
    "service-pulmonology": "أمراض الرئة",
    "service-pulmonology-text": "تشخيص وعلاج متقدم لجميع مشاكل الجهاز التنفسي",
    "service-orthopedics": "جراحة العظام",
    "service-orthopedics-text": "حلول فعالة لآلام المفاصل والعظام لاستعادة الحركة",
    "service-psychiatry-readmore": "اقرأ المزيد عن الطب النفسي",
    "service-gynecology-readmore": "اقرأ المزيد عن أمراض النساء",
    "service-pulmonology-readmore": "اقرأ المزيد عن أمراض الرئة",
    "service-orthopedics-readmore": "اقرأ المزيد عن جراحة العظام",
    "about-subtitle": "من نحن",
    "about-title": "فريق ذو خبرة",
    "about-text": "نحن ملتزمون بتقديم أعلى معايير الرعاية الصحية من خلال فريق طبي متميز وأحدث التقنيات العلاجية.",
    "tab-0": "أن نكون المزود الرائد والأكثر موثوقية للرعاية الصحية في المنطقة، ومعروفين بالتميز في رعاية المرضى والابتكار الطبي.",
    "tab-1": "مهمتنا هي تقديم رعاية شاملة ومتعاطفة للمرضى، لضمان رفاههم وتعزيز مجتمع صحي.",
    "tab-2": "نركز على الابتكار والكفاءة والنمو الاستراتيجي لتحسين خدماتنا باستمرار والبقاء في طليعة التقدم الطبي.",
    "tab-btn-0": "الرؤية",
    "tab-btn-1": "المهمة",
    "tab-btn-2": "الاستراتيجية",
    "appointment-btn": "احجز موعد",
    "blog-title": "آخر الأخبار",
    "blog-subtitle": "اطلع على تحديثاتنا الأخيرة",
    "contact-title": "تواصل معنا",
    "contact-subtitle": "نحن هنا لمساعدتك",
    "footer-text": "جميع الحقوق محفوظة © 2026",
        "about-subtitle": "من نحن",
    "about-title": "فريق ذو خبرة",
    "about-text": "نحن ملتزمون بتقديم أعلى معايير الرعاية الصحية من خلال فريق طبي متميز وأحدث التقنيات العلاجية.",
    "tab-btn-0": "الرؤية",
    "tab-btn-1": "المهمة",
    "tab-btn-2": "الإستراتيجية",
    "tab-0": "أن نكون المزود الرائد والأكثر ثقة للرعاية الصحية في المنطقة، معترفًا بنا للتميز في رعاية المرضى والابتكار الطبي.",
    "about-item-0": "رعاية طارئة 24/7",
    "about-item-1": "مرافق طبية متقدمة",
    "about-item-2": "فريق طبي خبير",
    "about-item-3": "نهج مركز على المريض",

    // Services / Listing
    "listing-subtitle": "قائمة الأطباء",
    "listing-title": "تصفح حسب التخصص",
    "service-1-title": "الطب النفسي",
    "service-1-text": "الصحة النفسية",
    "service-1-alt": "أيقونة الطب النفسي",
    "service-2-title": "أمراض النساء",
    "service-2-text": "رعاية النساء",
    "service-2-alt": "أيقونة أمراض النساء",
    "service-3-title": "أمراض الرئة",
    "service-3-text": "رعاية الصدر",
    "service-3-alt": "أيقونة أمراض الرئة",
    "service-4-title": "جراحة العظام",
    "service-4-text": "صحة العظام",
    "service-4-alt": "أيقونة جراحة العظام",
    "service-5-title": "طب الأطفال",
    "service-5-text": "صحة الأطفال",
    "service-5-alt": "أيقونة طب الأطفال",
    "service-6-title": "أمراض القلب",
    "service-6-text": "صحة القلب",
    "service-6-alt": "أيقونة أمراض القلب",
      "blog-subtitle": "الأخبار والمقالات",
  "blog-title": "أحدث المقالات",
  "blog-admin": "بواسطة المسؤول",
  "blog-category": "تخصص",
  "blog-readmore": "اقرأ المزيد",

  "blog-1-title": "هل الصيام المتقطع يقلل من سرطان المعدة",
  "blog-1-date": "30 مارس، 2026",
  "blog-1-text": "تُظهر الأبحاث الحديثة أن الصيام المتقطع يحسن و يعزز الصحة ويقوي المناعة. هذا التغيير البسيط في نمط الحياة يساعد في إصلاح الخلايا ويعزز صحة الجسم والقلب على المدى الطويل.",

  "blog-2-title": "منح الأطفال المزيد من الاستقلالية خلال الجائحة",
  "blog-2-date": "25 مارس، 2026",
  "blog-2-text": "تمكين الأطفال من اتخاذ خياراتهم الخاصة يعزز الثقة بالنفس والمرونة العقلية و يجعل ذلك الاطفال اكثر عرضا للمسئولية المبكرة. يوصي المتخصصون ببيئة داعمة لضمان النمو العاطفي الصحي والأسس القوية للمستقبل.",

  "blog-3-title": "كيف تؤثر الإفراط في الأكل والشرب على الكبد؟",
  "blog-3-date": "23 مارس، 2026",
  "blog-3-text": "يمكن أن يؤدي الاستهلاك المفرط للأطعمة المصنعة إلى تراكم الدهون بشكل كبير في الكبد. اتباع نظام غذائي متوازن وممارسة التمارين بانتظام أمران ضروريان لمنع الضرر واستعادة الوظائف الحيوية.",
    "footer-logo-alt": "الصفحة الرئيسية لميدلاب",
  // "footer-main-email": "البريد الرئيسي : <a href='mailto:contact@website.com'>contact@website.com</a>",
  // "footer-inquiries": "الاستفسارات : <a href='mailto:Info@mail.com'>Info@mail.com</a>",
  // "footer-office-tel": "هاتف المكتب : <a href='tel:01012345678'>01012345678</a>",
  // "footer-mobile": "الموبايل : <a href='tel:031234567'>03 1234567</a>",
  "footer-about-us": "معلومات عنا",
  "footer-about-text": "رعاية صحية عالية المستوى من خلال فرق خبراء وتقنيات متقدمة",
  "footer-address": "مصر، الإسكندرية <br> شارع فيكتوريا 51",
  "footer-services": "الخدمات",
  "footer-service-conditions": "الحالات",
  "footer-service-listing": "القائمة",
  "footer-service-how-it-works": "كيف تعمل الخدمة",
  "footer-service-what-we-offer": "ماذا نقدم",
  "footer-service-latest-news": "آخر الأخبار",
  "footer-service-contact-us": "اتصل بنا",
  "footer-useful-links": "روابط مفيدة",
  "footer-link-conditions": "الحالات",
  "footer-link-terms": "شروط الاستخدام",
  "footer-link-our-services": "خدماتنا",
  "footer-link-join-doctor": "انضم كطبيب",
  "footer-link-new-guests": "قائمة الضيوف الجدد",
  "footer-link-team-list": "قائمة الفريق",
  "footer-subscribe": "اشترك",
  "footer-subscribe-placeholder": "البريد الإلكتروني",
  "footer-subscribe-btn": "اشترك",
  "footer-subscribe-text": "احصل على آخر التحديثات عبر البريد الإلكتروني. يمكنك إلغاء الاشتراك في أي وقت",
  "footer-copyright": "&copy; ميدلاب 2026 | تم تصميم هذا الموقع بواسطة مصطفى عبدالقادر",
  }
};
// دالة تغيير اللغة لكل العناصر
const changeLanguage = (lang) => {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if(translations[lang][key]){
      el.innerHTML = translations[lang][key];
    }
  });

  // ترجمة الـ alt للصور
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const key = el.getAttribute('data-i18n-alt');
    if(translations[lang][key]){
      el.alt = translations[lang][key];
    }
  });

  // ترجمة الـ aria-label للأزرار
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    if(translations[lang][key]){
      el.setAttribute('aria-label', translations[lang][key]);
    }
  });

  // تحديث التابس
  tabBtns.forEach((btn, i) => {
    btn.innerHTML = translations[lang][`tab-btn-${i}`];
  });

  // إعادة عرض النص للتاب النشط حسب اللغة الحالية
  const activeIndex = Array.from(tabBtns).findIndex(btn => btn.classList.contains("active"));
  if(activeIndex !== -1){
    tabText.innerHTML = translations[lang][`tab-${activeIndex}`];
  }
}

// حدث عند الضغط على زر تغيير اللغة
if(langToggle){
  langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    changeLanguage(currentLang);
  });
}

// حدث عند الضغط على التابس
tabBtns.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    // هنا نستخدم currentLang عشان يبقى النص باللغة الحالية مش ترجع إنجليزي
    tabText.innerHTML = translations[currentLang][`tab-${i}`];
  });
});