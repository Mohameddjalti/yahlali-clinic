/* ==========================================================
   Dr Yahlali — script.js
   ----------------------------------------------------------
   ✏️  كل ما يحتاج تعديلاً موجود في كتلة CLINIC أدناه.
   ✏️  All editable content is in the CLINIC block below.
   ========================================================== */

const CLINIC = {
  /* ---- أرقام التواصل (أرقام كاملة بمفتاح الدولة، مثال: +213551234567) ---- */
  phone: "",      // رقم الهاتف للاتصال المباشر — ضع الرقم هنا
  whatsapp: "",   // رقم واتساب (بدون + ومسافات، مثال: 213551234567) — ضع الرقم هنا

  /* ---- الموقع: إحداثيات تقريبية لمدينة عين الدفلى — صححها بدقة من خرائط Google ---- */
  location: { lat: 36.2638, lng: 1.9683 },
  address: {
    ar: "[أضف العنوان الكامل هنا — الحي، الشارع، رقم المبنى]",
    fr: "[Ajoutez l'adresse complète ici — quartier, rue, numéro]"
  },

  /* ---- الطبيب ---- */
  doctorName: "Dr Yahlali",
  specialty: {
    ar: "[أضف التخصص هنا]",
    fr: "[Ajoutez la spécialité ici]"
  },
  /* الشهادات والمؤهلات: أضفها فقط إذا كانت موثقة. مثال: { ar: "...", fr: "..." } */
  credentials: [],

  /* ---- الخدمات: نصوص مؤقتة، عدّلها أو أضف/احذف بطاقات ---- */
  services: [
    { icon: "plus",   title: { ar: "خدمة طبية ١ — عدّل الاسم", fr: "Service médical 1 — à modifier" },
      desc:  { ar: "وصف مؤقت للخدمة. عدّله هنا.", fr: "Description provisoire. À modifier ici." } },
    { icon: "shield", title: { ar: "خدمة طبية ٢ — عدّل الاسم", fr: "Service médical 2 — à modifier" },
      desc:  { ar: "وصف مؤقت للخدمة. عدّله هنا.", fr: "Description provisoire. À modifier ici." } },
    { icon: "pulse",  title: { ar: "خدمة طبية ٣ — عدّل الاسم", fr: "Service médical 3 — à modifier" },
      desc:  { ar: "وصف مؤقت للخدمة. عدّله هنا.", fr: "Description provisoire. À modifier ici." } },
    { icon: "user",   title: { ar: "خدمة طبية ٤ — عدّل الاسم", fr: "Service médical 4 — à modifier" },
      desc:  { ar: "وصف مؤقت للخدمة. عدّله هنا.", fr: "Description provisoire. À modifier ici." } }
  ],

  /* ---- أوقات العمل: 0 = الأحد ... 6 = السبت. null = مغلق ---- */
  hours: {
    weekly: {
      0: { open: "09:00", close: "17:00" },
      1: { open: "09:00", close: "17:00" },
      2: { open: "09:00", close: "17:00" },
      3: { open: "09:00", close: "17:00" },
      4: { open: "09:00", close: "17:00" },
      5: null,
      6: null
    },
    slotMinutes: 30   // مدة الموعد بالدقائق
  },

  /* ---- صور العيادة: ضع صورك في مجلد assets وعدّل المسارات ---- */
  gallery: [
    { src: "assets/clinic-1.svg", alt: { ar: "استقبال العيادة", fr: "Accueil de la clinique" } },
    { src: "assets/clinic-2.svg", alt: { ar: "غرفة الفحص", fr: "Salle de consultation" } },
    { src: "assets/clinic-3.svg", alt: { ar: "قاعة الانتظار", fr: "Salle d'attente" } }
  ],

  /* ---- آراء المرضى: لا تضف إلا آراء حقيقية وبموافقة أصحابها ----
     مثال: { name: "اسم المريض", rating: 5, text: { ar: "...", fr: "..." } } */
  reviews: [],

  /* ---- الأسئلة الشائعة ---- */
  faq: [
    { q: { ar: "كيف أحجز موعداً؟", fr: "Comment prendre rendez-vous ?" },
      a: { ar: "املأ نموذج الحجز في الموقع واختر اليوم والوقت، ثم يُفتح واتساب برسالة جاهزة تُرسلها للعيادة.",
           fr: "Remplissez le formulaire, choisissez la date et l'heure, puis envoyez le message WhatsApp prérempli à la clinique." } },
    { q: { ar: "هل الحجز من الموقع مؤكد تلقائياً؟", fr: "La réservation en ligne est-elle confirmée automatiquement ?" },
      a: { ar: "لا. الطلب مجرد طلب، ولا يُعتبر موعداً مؤكداً إلا بعد تأكيد العيادة لك.",
           fr: "Non. La demande n'est qu'une demande : le rendez-vous n'est confirmé qu'après validation par la clinique." } },
    { q: { ar: "ما هي أوقات العمل؟", fr: "Quels sont les horaires ?" },
      a: { ar: "تجدها في قسم أوقات العمل أعلاه. قد تتغير في أيام العطل الرسمية.",
           fr: "Consultez la section horaires ci-dessus. Ils peuvent changer les jours fériés." } },
    { q: { ar: "ماذا أحضر معي إلى الموعد؟", fr: "Que dois-je apporter à mon rendez-vous ?" },
      a: { ar: "[أضف الجواب هنا]", fr: "[Ajoutez la réponse ici]" } },
    { q: { ar: "ماذا أفعل في حالة الطوارئ؟", fr: "Que faire en cas d'urgence ?" },
      a: { ar: "هذا الموقع لا يُستخدم للطوارئ. توجّه فوراً إلى أقرب مصلحة استعجالات أو اتصل بخدمات الطوارئ المحلية.",
           fr: "Ce site n'est pas destiné aux urgences. Rendez-vous immédiatement aux urgences les plus proches ou appelez les secours locaux." } }
  ]
};

/* ==========================================================
   النصوص المترجمة — Translations
   ========================================================== */
const I18N = {
  ar: {
    skip: "تخطي إلى المحتوى", brand_sub: "عيادة · عين الدفلى",
    nav_home: "الرئيسية", nav_about: "الطبيب", nav_services: "الخدمات", nav_gallery: "صور العيادة",
    nav_booking: "حجز موعد", nav_hours: "أوقات العمل", nav_location: "الموقع", nav_faq: "الأسئلة الشائعة", nav_reviews: "آراء المرضى",
    hero_eyebrow: "عيادة طبية · عين الدفلى، الجزائر",
    hero_lead: "رعاية طبية واضحة وإنسانية، بمواعيد منظمة واحترام لوقتك. تواصل معنا بالطريقة التي تناسبك.",
    btn_book: "احجز موعداً", btn_call: "اتصل بنا", btn_whatsapp: "واتساب",
    hero_card: "صحتك أولويتنا", hero_card_sub: "حجز سهل · تواصل مباشر · معلومات واضحة",
    qc_book: "حجز موعد", qc_book_sub: "اختر اليوم والوقت",
    qc_hours: "أوقات العمل", qc_hours_sub: "ساعات الاستقبال",
    qc_location: "الموقع", qc_location_sub: "الخريطة والعنوان",
    qc_contact: "التواصل", qc_contact_sub: "هاتف وواتساب",
    about_eyebrow: "الطبيب", specialty_label: "التخصص:",
    about_text: "نص تعريفي مؤقت: أضف هنا نبذة مختصرة عن مسار الطبيب وخبرته وفلسفته في العلاج. يتم تعديل هذا النص من ملف script.js.",
    services_eyebrow: "الخدمات", services_title: "الخدمات الطبية",
    services_intro: "قائمة مؤقتة. عدّل الخدمات من ملف script.js ليتم تحديثها في الموقع كله.",
    gallery_eyebrow: "المكان", gallery_title: "صور العيادة",
    booking_eyebrow: "الحجز", booking_title: "اطلب موعداً",
    booking_intro: "املأ النموذج واختر اليوم والوقت المناسبين لك.",
    booking_notice_title: "تنبيه مهم",
    booking_notice: "الحجز هنا مجرد طلب، ولا يُعتبر موعداً مؤكداً إلا بعد تأكيد العيادة لك.",
    f_name: "الاسم الكامل", f_phone: "رقم الهاتف", f_service: "نوع الزيارة",
    f_date: "التاريخ", f_time: "الوقت", f_note: "ملاحظة (اختياري)",
    btn_submit: "أرسل طلب الحجز",
    select_service: "— اختر نوع الزيارة —", select_date_first: "اختر التاريخ أولاً", select_time: "— اختر الوقت —",
    no_slots: "لا توجد مواعيد متاحة في هذا اليوم",
    closed_day: "العيادة مغلقة في هذا اليوم",
    err_name: "يرجى كتابة الاسم (حرفان على الأقل)",
    err_phone: "يرجى إدخال رقم هاتف صحيح",
    err_service: "يرجى اختيار نوع الزيارة",
    err_date: "يرجى اختيار تاريخ صالح (لا يمكن الحجز في الماضي)",
    err_closed: "العيادة مغلقة في هذا اليوم، اختر يوماً آخر",
    err_time: "يرجى اختيار الوقت",
    form_success: "تم فتح واتساب ببيانات طلبك. اضغط «إرسال» داخل واتساب ليصل الطلب إلى العيادة. هذا طلب وليس تأكيداً، وستتواصل معك العيادة للتأكيد.",
    form_not_configured: "خدمة إرسال الطلبات أونلاين غير مفعّلة بعد. يرجى الاتصال بالعيادة مباشرة.",
    booking_config_hint: "ملاحظة للمالك: أضف رقم واتساب في ملف script.js لتفعيل إرسال الطلبات.",
    config_hint: "ملاحظة للمالك: أضف أرقام الهاتف والواتساب في ملف script.js لتفعيل أزرار الاتصال.",
    not_configured: "لم يُضبط الرقم بعد",
    hours_eyebrow: "المواعيد", hours_title: "أوقات العمل",
    hours_note: "هذه الأوقات مؤقتة وتُعدّل من ملف script.js.",
    today: "اليوم", closed: "مغلق",
    location_eyebrow: "الموقع", location_title: "موقع العيادة",
    address_label: "العنوان:", address_short: "العنوان",
    open_gmaps: "فتح في خرائط Google", open_osm: "فتح في OpenStreetMap",
    contact_eyebrow: "التواصل", contact_title: "تواصل معنا",
    call_direct: "اتصال مباشر", wa_hint: "راسلنا مباشرة",
    faq_eyebrow: "مساعدة", faq_title: "الأسئلة الشائعة",
    reviews_eyebrow: "التقييمات", reviews_title: "آراء المرضى",
    reviews_empty_title: "لا توجد آراء منشورة حالياً",
    reviews_empty: "ستظهر هنا آراء المرضى بعد جمعها بموافقة أصحابها.",
    footer_tag: "عين الدفلى، الجزائر", footer_rights: "جميع الحقوق محفوظة",
    lightbox_close: "إغلاق", map_title: "خريطة موقع العيادة"
  },
  fr: {
    skip: "Aller au contenu", brand_sub: "Cabinet · Ain Defla",
    nav_home: "Accueil", nav_about: "Le médecin", nav_services: "Services", nav_gallery: "Photos",
    nav_booking: "Rendez-vous", nav_hours: "Horaires", nav_location: "Situation", nav_faq: "FAQ", nav_reviews: "Avis patients",
    hero_eyebrow: "Cabinet médical · Ain Defla, Algérie",
    hero_lead: "Des soins clairs et humains, des rendez-vous organisés et le respect de votre temps. Contactez-nous comme vous le souhaitez.",
    btn_book: "Prendre rendez-vous", btn_call: "Appeler", btn_whatsapp: "WhatsApp",
    hero_card: "Votre santé, notre priorité", hero_card_sub: "Réservation simple · Contact direct · Informations claires",
    qc_book: "Rendez-vous", qc_book_sub: "Choisissez le jour et l'heure",
    qc_hours: "Horaires", qc_hours_sub: "Heures d'accueil",
    qc_location: "Situation", qc_location_sub: "Carte et adresse",
    qc_contact: "Contact", qc_contact_sub: "Téléphone et WhatsApp",
    about_eyebrow: "Le médecin", specialty_label: "Spécialité :",
    about_text: "Texte de présentation provisoire : ajoutez ici une courte présentation du parcours, de l'expérience et de l'approche thérapeutique du médecin. Modifiable dans script.js.",
    services_eyebrow: "Services", services_title: "Services médicaux",
    services_intro: "Liste provisoire. Modifiez les services dans script.js pour mettre à jour tout le site.",
    gallery_eyebrow: "Le cabinet", gallery_title: "Photos du cabinet",
    booking_eyebrow: "Réservation", booking_title: "Demander un rendez-vous",
    booking_intro: "Remplissez le formulaire et choisissez le jour et l'heure qui vous conviennent.",
    booking_notice_title: "Information importante",
    booking_notice: "La réservation ici est une demande. Elle n'est considérée comme un rendez-vous confirmé qu'après validation par le cabinet.",
    f_name: "Nom complet", f_phone: "Numéro de téléphone", f_service: "Type de consultation",
    f_date: "Date", f_time: "Heure", f_note: "Remarque (facultatif)",
    btn_submit: "Envoyer la demande",
    select_service: "— Choisissez le type de consultation —", select_date_first: "Choisissez d'abord la date", select_time: "— Choisissez l'heure —",
    no_slots: "Aucun créneau disponible ce jour-là",
    closed_day: "Le cabinet est fermé ce jour-là",
    err_name: "Veuillez saisir votre nom (au moins 2 caractères)",
    err_phone: "Veuillez saisir un numéro de téléphone valide",
    err_service: "Veuillez choisir le type de consultation",
    err_date: "Veuillez choisir une date valide (pas de date passée)",
    err_closed: "Le cabinet est fermé ce jour-là, choisissez un autre jour",
    err_time: "Veuillez choisir l'heure",
    form_success: "WhatsApp s'est ouvert avec les données de votre demande. Appuyez sur « Envoyer » dans WhatsApp pour la transmettre au cabinet. Ceci est une demande, non une confirmation : le cabinet vous contactera pour valider.",
    form_not_configured: "L'envoi en ligne des demandes n'est pas encore activé. Veuillez appeler directement le cabinet.",
    booking_config_hint: "Note pour le titulaire : ajoutez le numéro WhatsApp dans script.js pour activer l'envoi des demandes.",
    config_hint: "Note pour le titulaire : ajoutez les numéros de téléphone et WhatsApp dans script.js pour activer les boutons de contact.",
    not_configured: "Numéro non encore configuré",
    hours_eyebrow: "Disponibilités", hours_title: "Horaires",
    hours_note: "Ces horaires sont provisoires et se modifient dans script.js.",
    today: "Aujourd'hui", closed: "Fermé",
    location_eyebrow: "Situation", location_title: "Situation du cabinet",
    address_label: "Adresse :", address_short: "Adresse",
    open_gmaps: "Ouvrir dans Google Maps", open_osm: "Ouvrir dans OpenStreetMap",
    contact_eyebrow: "Contact", contact_title: "Contactez-nous",
    call_direct: "Appel direct", wa_hint: "Écrivez-nous directement",
    faq_eyebrow: "Aide", faq_title: "Questions fréquentes",
    reviews_eyebrow: "Témoignages", reviews_title: "Avis des patients",
    reviews_empty_title: "Aucun avis publié pour le moment",
    reviews_empty: "Les avis des patients apparaîtront ici après collecte, avec l'accord de leurs auteurs.",
    footer_tag: "Ain Defla, Algérie", footer_rights: "Tous droits réservés",
    lightbox_close: "Fermer", map_title: "Carte du cabinet"
  }
};

const DAY_NAMES = {
  ar: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
  fr: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"]
};

const ICONS = {
  plus: '<path d="M12 5v14M5 12h14"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  pulse: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'
};

/* ==========================================================
   أدوات مساعدة
   ========================================================== */
let lang = "ar";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.ar[key] || key;
const L = (obj) => (obj ? obj[lang] || obj.ar || "" : "");
const pad = (n) => String(n).padStart(2, "0");
const digitsOnly = (s) => (s || "").replace(/\D/g, "");
const telValue = (s) => (s || "").replace(/[^\d+]/g, "");
const todayStr = () => {
  const n = new Date();
  return `${n.getFullYear()}-${pad(n.getMonth() + 1)}-${pad(n.getDate())}`;
};

function setActionState(el, enabled, href) {
  if (!el) return;
  if (enabled) {
    el.href = href;
    el.removeAttribute("aria-disabled");
    el.classList.remove("is-disabled");
    el.style.opacity = "";
    el.style.pointerEvents = "";
    el.removeAttribute("title");
  } else {
    el.href = "#";
    el.setAttribute("aria-disabled", "true");
    el.classList.add("is-disabled");
    el.style.opacity = ".55";
    el.style.pointerEvents = "none";
    el.title = t("not_configured");
  }
}

/* ==========================================================
   تطبيق اللغة دون إعادة تحميل الصفحة
   ========================================================== */
function applyStatic() {
  $$("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  $("#lang-switch").value = lang;
  $("#f-service") && renderServiceOptions();
  $("#address-text").textContent = L(CLINIC.address);
  $("#address-short").textContent = L(CLINIC.address);
  $("#specialty-text").textContent = L(CLINIC.specialty);
  $("#config-hint").textContent = t("config_hint");
  $("#booking-config-hint").textContent = t("booking_config_hint");
  $("#lb-close").setAttribute("aria-label", t("lightbox_close"));
  $("#map-frame").title = t("map_title");
  renderServices();
  renderCredentials();
  renderFaq();
  renderHours();
  renderGallery();
  renderReviews();
  renderTimeOptions();
  refreshBookingState();
  setupContactLinks();
}

function setLang(newLang, { save = true } = {}) {
  if (!I18N[newLang]) return;
  lang = newLang;
  const html = document.documentElement;
  html.lang = newLang;
  html.dir = newLang === "ar" ? "rtl" : "ltr";
  if (save) {
    try { localStorage.setItem("yahlali-lang", newLang); } catch (e) { /* التخزين غير متاح */ }
  }
  clearFormErrors();
  applyStatic();
}

/* ==========================================================
   الأقسام الديناميكية
   ========================================================== */
function renderServices() {
  const grid = $("#services-grid");
  grid.innerHTML = CLINIC.services.map((s) => `
    <article class="service-card">
      <div class="service-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[s.icon] || ICONS.plus}</svg>
      </div>
      <h3>${escapeHtml(L(s.title))}</h3>
      <p>${escapeHtml(L(s.desc))}</p>
    </article>`).join("");
}

function renderCredentials() {
  const box = $("#credentials");
  box.innerHTML = CLINIC.credentials
    .map((c) => `<span class="pill">${escapeHtml(L(c))}</span>`).join("");
}

let galleryBuilt = false;
function renderGallery() {
  const grid = $("#gallery-grid");
  grid.innerHTML = CLINIC.gallery.map((g, i) => `
    <button class="gallery-item" type="button" data-index="${i}" aria-label="${escapeHtml(L(g.alt))}">
      <img src="${g.src}" alt="${escapeHtml(L(g.alt))}" loading="lazy">
    </button>`).join("");
  galleryBuilt = true;
}

function renderFaq() {
  $("#faq-list").innerHTML = CLINIC.faq.map((item, i) => `
    <details ${i === 0 ? "open" : ""}>
      <summary>${escapeHtml(L(item.q))}</summary>
      <p>${escapeHtml(L(item.a))}</p>
    </details>`).join("");
}

function renderHours() {
  const todayIdx = new Date().getDay();
  $("#hours-body").innerHTML = DAY_NAMES[lang].map((name, idx) => {
    const w = CLINIC.hours.weekly[idx];
    const isToday = idx === todayIdx;
    const value = w ? `${w.open} – ${w.close}` : t("closed");
    return `
      <tr class="${w ? "" : "closed"} ${isToday ? "today" : ""}">
        <td>${name}${isToday ? `<span class="today-badge">${t("today")}</span>` : ""}</td>
        <td>${value}</td>
      </tr>`;
  }).join("");
}

function renderReviews() {
  const grid = $("#reviews-grid");
  if (!CLINIC.reviews.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <strong>${t("reviews_empty_title")}</strong>
        <span>${t("reviews_empty")}</span>
      </div>`;
    return;
  }
  grid.innerHTML = CLINIC.reviews.map((r) => `
    <figure class="review-card" style="margin:0">
      <div class="stars" aria-label="${r.rating}/5">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
      <p>${escapeHtml(L(r.text))}</p>
      <figcaption><strong>${escapeHtml(r.name)}</strong></figcaption>
    </figure>`).join("");
}

function renderServiceOptions() {
  const select = $("#f-service");
  const current = select.value;
  select.innerHTML =
    `<option value="">${t("select_service")}</option>` +
    CLINIC.services.map((s, i) => `<option value="${i}">${escapeHtml(L(s.title))}</option>`).join("");
  select.value = current;
}

/* ==========================================================
   نموذج الحجز: التاريخ والوقت
   ========================================================== */
function slotsFor(dateStr) {
  const day = new Date(dateStr + "T00:00:00").getDay();
  const w = CLINIC.hours.weekly[day];
  if (!w) return { closed: true, slots: [] };

  const [oh, om] = w.open.split(":").map(Number);
  const [ch, cm] = w.close.split(":").map(Number);
  const start = oh * 60 + om;
  const end = ch * 60 + cm;
  const step = CLINIC.hours.slotMinutes;

  const now = new Date();
  const isToday = dateStr === todayStr();
  const minStart = isToday ? now.getHours() * 60 + now.getMinutes() + 60 : 0;

  const slots = [];
  for (let m = start; m + step <= end; m += step) {
    if (m < minStart) continue;
    slots.push(`${pad(Math.floor(m / 60))}:${pad(m % 60)}`);
  }
  return { closed: false, slots };
}

function renderTimeOptions() {
  const dateInput = $("#f-date");
  const timeSelect = $("#f-time");
  const previous = timeSelect.value;
  const dateStr = dateInput.value;

  if (!dateStr) {
    timeSelect.innerHTML = `<option value="">${t("select_date_first")}</option>`;
    timeSelect.disabled = true;
    return;
  }
  const { closed, slots } = slotsFor(dateStr);
  if (closed) {
    timeSelect.innerHTML = `<option value="">${t("closed_day")}</option>`;
    timeSelect.disabled = true;
    return;
  }
  if (!slots.length) {
    timeSelect.innerHTML = `<option value="">${t("no_slots")}</option>`;
    timeSelect.disabled = true;
    return;
  }
  timeSelect.innerHTML =
    `<option value="">${t("select_time")}</option>` +
    slots.map((s) => `<option value="${s}">${s}</option>`).join("");
  timeSelect.disabled = false;
  if (slots.includes(previous)) timeSelect.value = previous;
}

function setupDateInput() {
  const dateInput = $("#f-date");
  dateInput.min = todayStr();
  dateInput.addEventListener("change", () => {
    clearError("date");
    clearError("time");
    renderTimeOptions();
  });
}

/* ==========================================================
   التحقق من الحقول
   ========================================================== */
function setError(field, key) {
  const wrap = $(`[name="${field}"]`)?.closest(".field");
  const msg = $(`[data-err="${field}"]`);
  if (wrap) wrap.classList.add("invalid");
  if (msg) msg.textContent = key ? t(key) : "";
}
function clearError(field) {
  const wrap = $(`[name="${field}"]`)?.closest(".field");
  const msg = $(`[data-err="${field}"]`);
  if (wrap) wrap.classList.remove("invalid");
  if (msg) msg.textContent = "";
}
function clearFormErrors() {
  ["name", "phone", "service", "date", "time"].forEach(clearError);
  const result = $("#form-result");
  result.hidden = true;
  result.innerHTML = "";
}

function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function validatePhone(v) {
  const p = v.replace(/[\s.\-()]/g, "");
  return /^\+?\d{9,15}$/.test(p);
}

function refreshBookingState() {
  const configured = digitsOnly(CLINIC.whatsapp).length >= 9;
  $("#submit-btn").disabled = !configured;
  $("#booking-config-hint").hidden = configured;
}

/* ==========================================================
   إرسال الطلب عبر واتساب (يفتحه المريض ويضغط إرسال بنفسه)
   ========================================================== */
function handleSubmit(e) {
  e.preventDefault();
  clearFormErrors();

  const form = e.target;
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const serviceIdx = form.service.value;
  const date = form.date.value;
  const time = form.time.value;
  const note = form.note.value.trim();

  let ok = true;
  if (name.length < 2) { setError("name", "err_name"); ok = false; }
  if (!validatePhone(phone)) { setError("phone", "err_phone"); ok = false; }
  if (serviceIdx === "") { setError("service", "err_service"); ok = false; }

  if (!date || date < todayStr()) {
    setError("date", "err_date"); ok = false;
  } else if (slotsFor(date).closed) {
    setError("date", "err_closed"); ok = false;
  }
  if (!time) { setError("time", "err_time"); ok = false; }

  if (!ok) {
    const firstInvalid = $(".field.invalid input, .field.invalid select");
    firstInvalid && firstInvalid.focus();
    return;
  }

  const serviceTitle = L(CLINIC.services[Number(serviceIdx)].title);
  const message = lang === "ar"
    ? [
        "طلب حجز موعد (بانتظار تأكيد العيادة)",
        `الاسم: ${name}`,
        `الهاتف: ${phone}`,
        `نوع الزيارة: ${serviceTitle}`,
        `التاريخ: ${date}`,
        `الوقت: ${time}`,
        note ? `ملاحظة: ${note}` : null
      ]
    : [
        "Demande de rendez-vous (en attente de confirmation du cabinet)",
        `Nom : ${name}`,
        `Téléphone : ${phone}`,
        `Consultation : ${serviceTitle}`,
        `Date : ${date}`,
        `Heure : ${time}`,
        note ? `Remarque : ${note}` : null
      ];

  const result = $("#form-result");
  const number = digitsOnly(CLINIC.whatsapp);

  if (number.length < 9) {
    result.className = "form-result notice notice-err";
    result.innerHTML = `<p>${t("form_not_configured")}</p>`;
    result.hidden = false;
    return;
  }

  const url = `https://wa.me/${number}?text=${encodeURIComponent(message.filter(Boolean).join("\n"))}`;
  window.open(url, "_blank", "noopener");

  result.className = "form-result notice notice-ok";
  result.innerHTML = `<p>${t("form_success")}</p>`;
  result.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* ==========================================================
   الخريطة وروابط الاتصال
   ========================================================== */
function setupMap() {
  const { lat, lng } = CLINIC.location;
  const d = 0.012;
  const bbox = [lng - d, lat - d, lng + d, lat + d].join(",");
  $("#map-frame").src =
    `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
  $("#gmaps-link").href = `https://www.google.com/maps?q=${lat},${lng}`;
  $("#osm-link").href = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`;
}

function setupContactLinks() {
  const hasPhone = telValue(CLINIC.phone).length >= 9;
  const hasWa = digitsOnly(CLINIC.whatsapp).length >= 9;

  $$(".js-call").forEach((el) => setActionState(el, hasPhone, `tel:${telValue(CLINIC.phone)}`));
  $$(".js-whatsapp").forEach((el) => setActionState(el, hasWa, `https://wa.me/${digitsOnly(CLINIC.whatsapp)}`));

  const shown = hasPhone ? CLINIC.phone : t("not_configured");
  $("#phone-text").textContent = shown;
  $("#phone-text").style.direction = "ltr";

  $("#config-hint").hidden = hasPhone && hasWa;
}

/* ==========================================================
   القائمة والصور المكبّرة
   ========================================================== */
function setupMenu() {
  const toggle = $("#menu-toggle");
  const nav = $("#main-nav");
  const close = () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  };
  toggle.addEventListener("click", () => {
    const open = !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (e) => { if (e.target.tagName === "A") close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

function setupLightbox() {
  const dlg = $("#lightbox");
  const img = $("#lb-img");
  $("#gallery-grid").addEventListener("click", (e) => {
    const btn = e.target.closest(".gallery-item");
    if (!btn) return;
    const item = CLINIC.gallery[Number(btn.dataset.index)];
    img.src = item.src;
    img.alt = L(item.alt);
    dlg.showModal();
  });
  $("#lb-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
}

/* ==========================================================
   التهيئة
   ========================================================== */
function init() {
  $("#year").textContent = new Date().getFullYear();

  // ضبط عناوين ومحتوى المعلومات المؤقتة
  $("#address-text").textContent = L(CLINIC.address);

  // اللغة المحفوظة أو العربية افتراضياً
  let saved = null;
  try { saved = localStorage.getItem("yahlali-lang"); } catch (e) { /* تجاهل */ }
  lang = I18N[saved] ? saved : "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  $("#lang-switch").addEventListener("change", (e) => setLang(e.target.value));
  $("#booking-form").addEventListener("submit", handleSubmit);
  $("#f-time").addEventListener("change", () => clearError("time"));
  $("#f-service").addEventListener("change", () => clearError("service"));
  ["name", "phone"].forEach((f) => {
    $(`[name="${f}"]`).addEventListener("input", () => clearError(f));
  });

  setupDateInput();
  setupMenu();
  setupLightbox();
  setupMap();
  setupContactLinks();

  applyStatic();
  renderServiceOptions();
  renderTimeOptions();
}

document.addEventListener("DOMContentLoaded", init);
