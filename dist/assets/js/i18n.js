// Bangla / English toggle for homepage (no backend, no reload).
// Elements opt in with data-i18n="key" (innerHTML swap) or
// data-i18n-ph="key" (placeholder swap). English is the default and is
// cached from the original HTML, so only Bangla strings live here.
// Choice persists in localStorage ("portfolio-lang").

const I18N_BN = {
  'nav.home': 'হোম',
  'nav.about': 'পরিচিতি',
  'nav.services': 'সার্ভিস',
  'nav.portfolio': 'পোর্টফোলিও',
  'nav.skills': 'দক্ষতা',
  'nav.experience': 'অভিজ্ঞতা',
  'nav.contact': 'যোগাযোগ',
  'nav.blog': 'ব্লগ',
  'nav.explore': 'এক্সপ্লোর <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',

  'hero.badge': 'নতুন প্রজেক্ট নিচ্ছি',
  'hero.title': 'হ্যালো, আমি <span class="gradient-text">মারুফ</span><br>প্রফেশনাল<br><span class="typing-text">গ্রাফিক ডিজাইনার</span>',
  'hero.desc': 'ব্র্যান্ড আইডেন্টিটি, লোগো ডিজাইন, প্রিন্ট ডিজাইন আর UI/UX-এ দক্ষ। NSDA লেভেল ৩ সার্টিফাইড ৬+ মাসের অভিজ্ঞতায় দৃষ্টিনন্দন ভিজ্যুয়াল সমাধান তৈরি করি।',
  'hero.stat1': 'মাস অভিজ্ঞতা',
  'hero.stat2': 'NSDA লেভেল ৩',
  'hero.stat3': 'বিহ্যান্স ফিচার্ড',
  'hero.btn1': 'আমার কাজ দেখুন',
  'hero.btn2': 'যোগাযোগ করুন',

  'intro.label': 'পরিচিতি',
  'intro.title': 'প্রফেশনাল গ্রাফিক ডিজাইনার',
  'intro.desc': 'ক্রিয়েটিভিটি কে স্ট্র্যাটেজির সাথে জোড়া দিই যাতে ভিজ্যুয়াল সমাধান কমিউনিকেস, কনভার্ট আর ক্যাপটিভেট করে।',
  'intro.subtitle': 'ফলাফল-সাধক ডিজাইন',
  'intro.text': 'আমি মোঃ মারুফ হোসেন, বাংলাদেশের গাজীপুরে अवस्थित একটি প্রফেশনাল গ্রাফিক ডিজাইনার। আমার দক্ষতা ব্র্যান্ড আইডেন্টিটি, লোগো ডিজাইন, প্রিন্ট ডিজাইন আর UI/UX ডিজাইন-এ বিস্তৃত — সবই শক্ত ডিজাইন নীতিমালা আর আধুনিক টুলের উপর ভিত্তি করে।',
  'intro.text2': 'NSDA গ্রাফিক্স ডিজাইন লেভেল ৩ সার্টিফিকেশন ও হাতের অভিজ্ঞতার সাথে, আমি এমন ভিজ্যুয়াল আইডেন্টিটি তৈরি করি যা কেবল সুন্দর নয়, বরং ব্যবসার লক্ষ্যের সাথে কৌশলগতভাবে সই। আমার কাজ বিহ্যান্স-এ ফিচার্ড হয়েছে আর অ্যাডোবি স্টকে লাইসেন্সিং-এর জন্য উপলব্ধ।',
  'intro.highlights': '',
  'skills.core': 'কোর ডিজাইন স্কিল',

  'skills.ai': 'Adobe Illustrator',
  'skills.ps': 'Adobe Photoshop',
  'skills.canva': 'Canva',
  'skills.figma': 'Figma',
  'skills.indesign': 'InDesign',
  'skills.xd': 'Adobe XD',
  'skills.designskills': 'ডিজাইন দক্ষতা',
  'skills.vector': 'ভেক্টর আর্ট',
  'skills.typography': 'টাইপোগ্রাফি',
  'skills.branding': 'ব্র্যান্ড আইডেন্টিটি',
  'skills.print': 'প্রিন্ট ডিজাইন',
  'skills.layout': 'লেআউট ডিজাইন',
  'skills.color': 'কালার থিওরি',
  'skills.composition': 'কম্পোজিশন',
  'skills.mockup': 'মকআপ ক্রিয়েশন',
  'skills.web': 'ওয়েব ও কোড',
  'skills.html': 'HTML5',
  'skills.css': 'CSS3',
  'skills.js': 'JavaScript',
  'skills.responsive': 'রেসপন্সিভ ডিজাইন',
  'skills.vite': 'Vite',
  'skills.git': 'Git',
  'skills.software': 'সফটওয়্যার দক্ষতা',

  'cert.title': 'NSDA গ্রাফিক্স ডিজাইন লেভেল ৩',
  'cert.desc': 'সরকারি স্বীকৃত সার্টিফিকেশন যা গ্রাফিক ডিজাইন নীতিমালা, সফটওয়্যার দক্ষতা, টাইপোগ্রাফি, কালার থিওরি, প্রিন্ট প্রোডাকশন আর পোর্টফোলিও ডেভেলপমেন্ট-এ প্রফেশনাল কমপিটেন্সি যাচাই করে।',

  'services.label': 'আমি যা দিই',
  'services.title': 'ডিজাইন সার্ভিস',
  'services.desc': 'আপনার ব্র্যান্ডের уникаল প্রয়োজনের জন্য সমগ্র গ্রাফিক ডিজাইন সমাধান।',
  'services.s1t': 'ব্র্যান্ড আইডেন্টিটি ডিজাইন',
  'services.s1d': 'লোগো, কালার প্যালেট, টাইপোগ্রাফি আর ব্র্যান্ড গাইডলাইনসহ সম্পূর্ণ ব্র্যান্ড আইডেন্টিটি সিস্টেম যা সुसংগত ভিজ্যুয়াল ভাষা স্থাপন করে।',
  'services.s2t': 'লোগো ডিজাইন',
  'services.s2d': 'ভেক্টর ফরম্যাটে বনানো স্বতন্ত্র, স্কেলেবল লোগো — কনসেপ্ট স্কেচ থেকে প্রিন্ট ও ডিজিটাল ব্যবহারের জন্য ফাইনাল ডেলিভারিবল পর্যন্ত।',
  'services.s3t': 'প্রিন্ট ডিজাইন',
  'services.s3d': 'ব্যবসা কার্ড, ব্রোশার, পোস্টার, প্যাকেজিং আর মার্কেটিং কল্যাণের প্রোডাকশন-রেডি প্রিন্ট ম্যাটেরিয়াল পেশাদার প্রিন্টিং-এর জন্য অপ্টিমাইজড।',
  'services.s4t': 'UI/UX ডিজাইন',
  'services.s4d': 'ওয়েব ও মোবাইল অ্যাপ্লিকেশনের জন্য ইউজার-সেন্ট্রিক ইন্টারফেস ডিজাইন — ওয়ায়ারফ্রেম, প্রোটোটাইপ, ডিজাইন সিস্টেম ও ডেভেলপার হ্যান্ডঅফ-রেডি স্পেসিফিকেশন।',

  'portfolio.label': 'নির্বাচিত কাজ',
  'portfolio.title': 'পোর্টফোলিও',
  'portfolio.desc': 'আসল ক্লায়েন্ট প্রজেক্ট আর ফিচার্ড ডিজাইন। প্রতিটি পিস কৌশলগত চিন্তা আর শিল্পকর্ম প্রদর্শন করে।',
  'portfolio.all': 'সব',
  'portfolio.branding': 'ব্র্যান্ড আইডেন্টিটি',
  'portfolio.print': 'প্রিন্ট ডিজাইন',
  'portfolio.digital': 'ডিজিটাল/UI',
  'portfolio.cat.branding': 'ব্র্যান্ড আইডেন্টিটি',
  'portfolio.cat.print': 'প্রিন্ট ডিজাইন',

  'experience.label': 'যাত্রা',
  'experience.title': 'অভিজ্ঞতা ও অর্জন',
  'experience.desc': 'আসল ক্লায়েন্ট কাজ থেকে প্রফেশনাল টাইমলাইন ও পরিমাপযোগ্য ফলাফল।',
  'experience.skills': 'টেকনিক্যাল স্কিল প্রফিশিয়েন্সি',
  'experience.achievements': 'প্রধান অর্জন',
  'experience.ach1': 'প্রজেক্ট সম্পন্ন',
  'experience.ach2': 'লেভেল ৩ সার্টিফাইড',
  'experience.ach3': 'বিহ্যান্স ফিচার্ড',
  'experience.ach4': 'অ্যাডোবি স্টক কন্ট্রিবিউটর',
  'experience.timeline': 'প্রফেশনাল টাইমলাইন',
  'experience.current.role': 'ফ্রিল্যান্স গ্রাফিক ডিজাইনার',
  'experience.current.company': 'স্ব-নিযুক্ত',
  'experience.current.period': '২০২৪ — বর্তমান',
  'experience.current.desc': 'বাংলাদেশ ও আন্তর্জাতিক ক্লায়েন্টের জন্য ব্র্যান্ড আইডেন্টিটি, লোগো ডিজাইন, প্রিন্ট ডিজাইন আর UI/UX সমাধান সরবরাহ করছি। ডিসকভারি থেকে ডেলিভারি পর্যন্ত এন্ড-টু-এন্ড ডিজাইন প্রসেস পরিচালনা করি।',
  'experience.edu.role': 'NSDA গ্রাফিক্স ডিজাইন লেভেল ৩',
  'experience.edu.institute': 'ন্যাশনাল স্কিলস ডেভেলপমেন্ট অথরিটি',
  'experience.edu.period': '২০২৪',
  'experience.edu.desc': 'ডিজাইন নীতিমালা, অ্যাডোবি ক্রিয়েটিভ স্যুট দক্ষতা, টাইপোগ্রাফি, কালার থিওরি, প্রিন্ট প্রোডাকশন আর পোর্টফোলিও ডেভেলপমেন্ট কভার করে সরকারি স্বীকৃত সার্টিফিকেশন।',
  'experience.edu.cert': 'সার্টিফাইড',
  'experience.uni.role': 'ব্যাচেলর ডিগ্রি',
  'experience.uni.institute': 'গোনো ইউনিভার্সিটি',
  'experience.uni.period': '২০২১ — ২০২৫',
  'experience.uni.desc': 'কম্পিউটার সায়েন্স ও ডিজাইন নীতিমালার একাডেমিক ফাউন্ডেশন। টেকনিক্যাল প্রব্লেম-সলভিং স্কিলস ক্রিয়েটিভ কোর্সওয়ার্কের পাশাপাশি ডেভেলপ করা হয়েছে।',

  'blog.label': 'ইনসাইটস',
  'blog.title': 'সাম্প্রতিক আর্টিকেল',
  'blog.desc': 'ডিজাইন ইনসাইট, ক্রিয়েটিভ প্রসেস ব্রেকডাউন ও ফ্রিল্যানসিং লেসন।',
  'blog.viewall': 'সব আর্টিকেল দেখুন ↗',
  'blog.cat.branding': 'ব্র্যান্ড আইডেন্টিটি',
  'blog.cat.logo': 'লোগো ডিজাইন',
  'blog.cat.print': 'প্রিন্ট ডিজাইন',
  'blog.post1.title': 'মনে রাখার মতো ব্র্যান্ড আইডেন্টিটি কিভাবে বানাবেন: একটি ডিজাইনারের প্রসেস',
  'blog.post1.excerpt': 'ডিসকভারি থেকে ডেলিভারি পর্যন্ত — সुसংগত ব্র্যান্ড আইডেন্টিটি তৈরি করার জন্য আমার যাচাইকৃত ধাপে ধাপে ফ্রেমওয়ার্ক।',
  'blog.post2.title': 'লোগো ডিজাইন নীতিমালা: সাদगी, বহুমুখিতা ও স্নåendeলেসনেস',
  'blog.post2.excerpt': 'মূল নীতিমালা যা ভালো লোগোকে দারুণ লোগো থেকে আলাদা করে — আর আপনার ডিজাইন ওয়ার্ক-এ সেগুলো কীভাবে প্রয়োগ করবেন।',
  'blog.post3.title': 'প্রিন্ট ডিজাইন এসেনশিয়াল: স্ক্রিন থেকে কাগজে অপ্রত্যাশিত ঘটনা ছাড়া',
  'blog.post3.excerpt': 'কালার মোড, ব্লিড, রেজোলিউশন, আর ফাইল প্রিপারেশন — প্রতিবার পেশাদার প্রিন্ট ফলাফল পেতে যা জানা দরকার।',

  'contact.label': 'যোগাযোগ করুন',
  'contact.title': 'একটি প্রজেক্ট শুরু করুন',
  'contact.desc': 'আপনার ব্র্যান্ড উন্নত করতে প্রস্তুত? আপনার ডিজাইন চাহিদা নিয়ে আলোচনা করি আর মিলে কিছু অসাধারণ তৈরি করি।',
  'contact.email': 'ইমেইল',
  'contact.phone': 'ফোন / ওয়াটসঅ্যাপ',
  'contact.location': 'অবস্থান',
  'contact.loc': 'গাজীপুর, ঢাকা, বাংলাদেশ<br>বিশ্বব্যাপী ক্লায়েন্ট সার্ভ করি',
  'contact.name': 'আপনার নাম',
  'contact.nameError': 'আপনার নাম লিখুন',
  'contact.emailPh': 'আপনার ইমেইল',
  'contact.emailError': 'বৈধ ইমেইল লিখুন',
  'contact.service': 'প্রয়োজনীয় সার্ভিস',
  'contact.serviceError': 'একটি সার্ভিস নির্বাচন করুন',
  'contact.service1': 'ব্র্যান্ড আইডেন্টিটি ডিজাইন',
  'contact.service2': 'কাস্টম লোগো ডিজাইন',
  'contact.service3': 'প্রিন্ট ডিজাইন',
  'contact.service4': 'UI/UX ডিজাইন',
  'contact.service5': 'ডিজাইন কনসালটেশন',
  'contact.msg': 'প্রজেক্টের বিস্তারিত',
  'contact.msgError': 'আপনার প্রজেক্ট বর্ণনা করুন',
  'contact.send': 'মেসেজ পাঠান',
  'contact.book': '📅 ৩০ মিনিট কল বুক করুন ↗',

  'footer.tagline': 'বাংলাদেশের প্রফেশনাল গ্রাফিক ডিজাইনার — ব্র্যান্ড আইডেন্টিটি, লোগো ডিজাইন, প্রিন্ট ডিজাইন আর UI/UX-এ দক্ষ। NSDA লেভেল ৩ সার্টিফাইড।',
  'footer.quick': 'দ্রুত লিংক',
  'footer.services': 'ডিজাইন সার্ভিস',
  'footer.connect': 'যোগাযোগ ও এক্সপ্লোর',
  'footer.legal': 'আস্তিত্ব ও কানूনী',
  'footer.nlText': 'মাসিক ডিজাইন ইনসাইট ও টিপস পান।',
  'footer.nlPh': 'ইমেইল ঠিকানা',
  'footer.nlBtn': 'সাবস্ক্রাইব',
  'footer.credit': 'মারুফ দ্বারা ডিজাইন ও ডেভেলপড বাংলাদেশে',

  'hire.title': 'মার্কেটপ্লেস পছন্দ করেন?',
  'hire.desc': 'রিভিউ ও এস্ক্রো সুরক্ষার সাথে নিরাপদে হায়ার করুন।',

  'float.chat': 'মারুফের সাথে চ্যাট করুন!',

  'roi.sub': 'গ্রোথ প্ল্যান করুন',
  'roi.title': 'রানিৎ ROI ক্যালকুলেটর',
  'roi.cta': 'এই কাস্টম প্ল্যানটি নিন'
};

const TYPING_BN = ['গ্রাফিক ডিজাইনার', 'ব্র্যান্ড আইডেন্টিটি ডিজাইনার', 'লোগো ডিজাইনার', 'প্রিন্ট ডিজাইনার', 'UI/UX ডিজাইনার', 'ভেক্টর আর্টিস্ট'];

function getLang() {
  return localStorage.getItem('portfolio-lang') || 'en';
}

function applyLang(lang) {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    if (el._enHTML === undefined) el._enHTML = el.innerHTML;
    const key = el.getAttribute('data-i18n');
    el.innerHTML = (lang === 'bn' && I18N_BN[key]) ? I18N_BN[key] : el._enHTML;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    if (el._enPH === undefined) el._enPH = el.getAttribute('placeholder') || '';
    const key = el.getAttribute('data-i18n-ph');
    el.setAttribute('placeholder', (lang === 'bn' && I18N_BN[key]) ? I18N_BN[key] : el._enPH);
  });
  document.querySelectorAll('[data-i18n-label]').forEach((el) => {
    if (el._enT === undefined) el._enT = el.textContent;
    const key = el.getAttribute('data-i18n-label');
    el.textContent = (lang === 'bn' && I18N_BN[key]) ? I18N_BN[key] : el._enT;
  });

  document.documentElement.setAttribute('lang', lang === 'bn' ? 'bn' : 'en');
  localStorage.setItem('portfolio-lang', lang);

  window.__typingWords = lang === 'bn' ? TYPING_BN : null;

  const btn = document.getElementById('lang-toggle');
  if (btn) {
    btn.textContent = lang === 'bn' ? 'EN' : 'বাং';
    btn.setAttribute('aria-label', lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখো');
    btn.classList.toggle('active', lang === 'bn');
  }

  window.dispatchEvent(new Event('portfolio-lang-change'));
}

document.addEventListener('DOMContentLoaded', () => {
  applyLang(getLang());
  const btn = document.getElementById('lang-toggle');
  if (btn) {
    btn.addEventListener('click', () => {
      applyLang(getLang() === 'bn' ? 'en' : 'bn');
    });
  }
});