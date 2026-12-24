import { apiInitializer } from "discourse/lib/api";

const EXPERT_ABOUT_URL = "https://en.sorumatik.co/about";
const UT_HUB_URL =
  "https://en.sorumatik.co/t/indonesian-university-study-hub-complete-index-of-ut-diskusi-tugas-guides-by-subject/326832";
const EXPERT_AUTHORS = new Set([
  "academic_advisor",
  "sorumatik",
  "sorumatik_ai",
  "uzman_cevap",
]);

const ID_PATTERN =
  /\b(tugas|diskusi|kewirausahaan|bahasa-indonesia|hukum-bisnis|literasi-informasi|kewarganegaraan|pancasila|manajemen|akuntansi|ekonomi|sebuah|perusahaan|merupakan|jelaskan|analisis)\b/i;

const UT_COURSE_HUBS = [
  {
    match: /kewirausahaan|kewirausaha/i,
    course: "Kewirausahaan di Era Digital (UT)",
    links: [
      { label: "Tugas 1", url: "https://en.sorumatik.co/t/tugas-1-kewirausahaan-di-era-digital/326170" },
      { label: "Diskusi 2", url: "https://en.sorumatik.co/t/diskusi-2-kewirausahaan-di-era-digital/326132" },
      { label: "Diskusi 4", url: "https://en.sorumatik.co/t/diskusi-4-kewirausahaan-di-era-digital/326210" },
      { label: "Diskusi 6", url: "https://en.sorumatik.co/t/diskusi6-kewirausahaan-di-era-digital/326362" },
      { label: "Diskusi 8", url: "https://en.sorumatik.co/t/diskusi8-kewirausaha-diera-digital/326794" },
    ],
  },
  {
    match: /bahasa[\s-]*indonesia/i,
    course: "Bahasa Indonesia (MKWU4108 — UT)",
    links: [
      { label: "Diskusi 6 Bahasa Indonesia", url: "https://en.sorumatik.co/t/diskusi-6-bahasa-indonesia/325245" },
      { label: "Indeks Lengkap UT", url: UT_HUB_URL },
    ],
  },
  {
    match: /literasi[\s-]*informasi/i,
    course: "Literasi Informasi (UT)",
    links: [
      { label: "Panduan Literasi Informasi", url: "https://en.sorumatik.co/t/literasi-informasi/326357" },
      { label: "Indeks Lengkap UT", url: UT_HUB_URL },
    ],
  },
  {
    match: /hukum[\s-]*bisnis/i,
    course: "Hukum Bisnis (EKMA4316 — UT)",
    links: [
      { label: "Pembahasan Hukum Bisnis", url: "https://en.sorumatik.co/t/hukum-bisnis/326078" },
      { label: "Indeks Lengkap UT", url: UT_HUB_URL },
    ],
  },
];

function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function decimalToFraction(rawVal) {
  const str = String(rawVal).trim();
  if (!str || Number.isNaN(Number(str))) {
    return { answer: "Enter a valid decimal number", steps: "" };
  }
  const sign = Number(str) < 0 ? "-" : "";
  const absStr = str.replace(/^[-+]/, "");
  if (!absStr.includes(".")) {
    return {
      answer: `${sign}${absStr} / 1`,
      steps: `Integer value equals ${sign}${absStr}/1.`,
    };
  }
  const parts = absStr.split(".");
  const decimals = parts[1].length;
  const denom = Math.pow(10, Math.min(decimals, 8));
  const numer = Math.round(Number(absStr) * denom);
  const divisor = gcd(numer, denom);
  const simpN = numer / divisor;
  const simpD = denom / divisor;
  return {
    answer: `${sign}${simpN} / ${simpD}`,
    steps: `Step 1: Write as ${sign}${numer}/${denom} · Step 2: Divide numerator & denominator by GCD (${divisor}) = ${sign}${simpN}/${simpD}`,
  };
}

const CALCULATORS = [
  {
    id: "cylinder-volume",
    match: /cylinder.*volume|volume.*cylinder/i,
    title: "Interactive Cylinder Volume Calculator",
    formula: "V = π × r² × h",
    fields: [
      { key: "r", label: "Radius (r)", def: "5" },
      { key: "h", label: "Height (h)", def: "10" },
    ],
    compute: ({ r, h }) => {
      const v = Math.PI * r * r * h;
      return {
        answer: `Volume (V) = ${v.toFixed(4)} cubic units`,
        steps: `Step 1: r² = ${(r * r).toFixed(4)} · Step 2: π × ${(r * r).toFixed(4)} × ${h} = ${v.toFixed(4)}`,
      };
    },
  },
  {
    id: "sphere-volume",
    match: /sphere.*volume|volume.*sphere/i,
    title: "Interactive Sphere Volume Calculator",
    formula: "V = (4/3) × π × r³",
    fields: [{ key: "r", label: "Radius (r)", def: "4" }],
    compute: ({ r }) => {
      const v = (4 / 3) * Math.PI * r * r * r;
      return {
        answer: `Volume (V) = ${v.toFixed(4)} cubic units`,
        steps: `Step 1: r³ = ${(r * r * r).toFixed(4)} · Step 2: (4/3) × π × ${(r * r * r).toFixed(4)} = ${v.toFixed(4)}`,
      };
    },
  },
  {
    id: "cone-volume",
    match: /cone.*volume|volume.*cone/i,
    title: "Interactive Cone Volume Calculator",
    formula: "V = (1/3) × π × r² × h",
    fields: [
      { key: "r", label: "Radius (r)", def: "3" },
      { key: "h", label: "Height (h)", def: "9" },
    ],
    compute: ({ r, h }) => {
      const v = (1 / 3) * Math.PI * r * r * h;
      return {
        answer: `Volume (V) = ${v.toFixed(4)} cubic units`,
        steps: `Step 1: r² × h = ${(r * r * h).toFixed(4)} · Step 2: (1/3) × π × ${(r * r * h).toFixed(4)} = ${v.toFixed(4)}`,
      };
    },
  },
  {
    id: "cube-volume",
    match: /cube.*volume|volume.*cube/i,
    title: "Interactive Cube Volume Calculator",
    formula: "V = a³",
    fields: [{ key: "a", label: "Edge length (a)", def: "6" }],
    compute: ({ a }) => ({
      answer: `Volume (V) = ${(a * a * a).toFixed(4)} cubic units`,
      steps: `Step 1: ${a} × ${a} × ${a} = ${(a * a * a).toFixed(4)}`,
    }),
  },
  {
    id: "pyramid-volume",
    match: /pyramid.*volume|volume.*pyramid/i,
    title: "Interactive Pyramid Volume Calculator",
    formula: "V = (1/3) × l × w × h",
    fields: [
      { key: "l", label: "Base length (l)", def: "6" },
      { key: "w", label: "Base width (w)", def: "4" },
      { key: "h", label: "Height (h)", def: "9" },
    ],
    compute: ({ l, w, h }) => {
      const v = (l * w * h) / 3;
      return {
        answer: `Volume (V) = ${v.toFixed(4)} cubic units`,
        steps: `Step 1: Base area = ${(l * w).toFixed(4)} · Step 2: (${(l * w).toFixed(4)} × ${h}) / 3 = ${v.toFixed(4)}`,
      };
    },
  },
  {
    id: "prism-volume",
    match: /rectangular.*prism.*volume|volume.*rectangular.*prism/i,
    title: "Interactive Rectangular Prism Volume Calculator",
    formula: "V = l × w × h",
    fields: [
      { key: "l", label: "Length (l)", def: "8" },
      { key: "w", label: "Width (w)", def: "5" },
      { key: "h", label: "Height (h)", def: "4" },
    ],
    compute: ({ l, w, h }) => ({
      answer: `Volume (V) = ${(l * w * h).toFixed(4)} cubic units`,
      steps: `Step 1: ${l} × ${w} × ${h} = ${(l * w * h).toFixed(4)}`,
    }),
  },
  {
    id: "circle-area",
    match: /circle.*area|area.*circle/i,
    title: "Interactive Circle Area Calculator",
    formula: "A = π × r²",
    fields: [{ key: "r", label: "Radius (r)", def: "7" }],
    compute: ({ r }) => {
      const a = Math.PI * r * r;
      return {
        answer: `Area (A) = ${a.toFixed(4)} square units`,
        steps: `Step 1: r² = ${(r * r).toFixed(4)} · Step 2: π × ${(r * r).toFixed(4)} = ${a.toFixed(4)}`,
      };
    },
  },
  {
    id: "rectangle-area",
    match: /rectangle.*area|area.*rectangle/i,
    title: "Interactive Rectangle Area Calculator",
    formula: "A = length (l) × width (w)",
    fields: [
      { key: "l", label: "Length (l)", def: "12" },
      { key: "w", label: "Width (w)", def: "5" },
    ],
    compute: ({ l, w }) => ({
      answer: `Area (A) = ${(l * w).toFixed(4)} square units`,
      steps: `Step 1: ${l} × ${w} = ${(l * w).toFixed(4)}`,
    }),
  },
  {
    id: "parallelogram-area",
    match: /parallelogram.*area|area.*parallelogram/i,
    title: "Interactive Parallelogram Area Calculator",
    formula: "A = base (b) × height (h)",
    fields: [
      { key: "b", label: "Base (b)", def: "10" },
      { key: "h", label: "Height (h)", def: "6" },
    ],
    compute: ({ b, h }) => ({
      answer: `Area (A) = ${(b * h).toFixed(4)} square units`,
      steps: `Step 1: ${b} × ${h} = ${(b * h).toFixed(4)}`,
    }),
  },
  {
    id: "trapezoid-area",
    match: /trapezoid.*area|area.*trapezoid/i,
    title: "Interactive Trapezoid Area Calculator",
    formula: "A = ((a + b) / 2) × h",
    fields: [
      { key: "a", label: "Base a", def: "8" },
      { key: "b", label: "Base b", def: "12" },
      { key: "h", label: "Height (h)", def: "5" },
    ],
    compute: ({ a, b, h }) => {
      const area = ((a + b) / 2) * h;
      return {
        answer: `Area (A) = ${area.toFixed(4)} square units`,
        steps: `Step 1: (${a} + ${b}) / 2 = ${((a + b) / 2).toFixed(4)} · Step 2: ${((a + b) / 2).toFixed(4)} × ${h} = ${area.toFixed(4)}`,
      };
    },
  },
  {
    id: "square-area",
    match: /square.*area|area.*square/i,
    title: "Interactive Square Area Calculator",
    formula: "A = s²",
    fields: [{ key: "s", label: "Side (s)", def: "8" }],
    compute: ({ s }) => ({
      answer: `Area (A) = ${(s * s).toFixed(4)} square units`,
      steps: `Step 1: ${s} × ${s} = ${(s * s).toFixed(4)}`,
    }),
  },
  {
    id: "ounces-cups",
    match: /ounce.*cup|cup.*ounce|fl-oz|\boz\b.*cup|cup.*\boz\b/i,
    title: "Interactive Cups ↔ Fluid Ounces Converter (US)",
    formula: "1 US Cup = 8 US Fluid Ounces (fl oz) · 1 Cup ≈ 236.588 mL",
    fields: [{ key: "c", label: "Cups (US)", def: "1" }],
    compute: ({ c }) => ({
      answer: `${c} US cup(s) = ${(c * 8).toFixed(2)} fl oz (${(c * 236.588).toFixed(1)} mL)`,
      steps: `Step 1: ${c} × 8 fl oz = ${(c * 8).toFixed(2)} fl oz`,
    }),
  },
  {
    id: "quarts-cups",
    match: /quart.*cup|cup.*quart/i,
    title: "Interactive Quarts ↔ Cups Converter (US)",
    formula: "1 US Quart = 4 US Cups · 1 US Cup = 0.25 US Quarts",
    fields: [{ key: "q", label: "Quarts (US)", def: "1" }],
    compute: ({ q }) => ({
      answer: `${q} US quart(s) = ${(q * 4).toFixed(2)} US cups (${(q * 32).toFixed(1)} fl oz)`,
      steps: `Step 1: ${q} × 4 cups = ${(q * 4).toFixed(2)} cups`,
    }),
  },
  {
    id: "decimal-to-fraction",
    match: /decimal.*to.*fraction|fraction.*from.*decimal/i,
    title: "Interactive Decimal to Fraction Converter",
    formula: "Simplified Fraction = Numerator / Denominator (reduced by GCD)",
    rawInput: true,
    fields: [{ key: "d", label: "Decimal (e.g. 0.75)", def: "0.75", type: "text" }],
    compute: ({ d }) => decimalToFraction(d),
  },
];

function upsertJsonLd(id, data) {
  let el = document.getElementById(id);
  if (!data) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

function cleanAuthor(author) {
  if (!author || typeof author !== "object") return;
  const name = (author.name || "").trim();
  if (EXPERT_AUTHORS.has(name.toLowerCase())) {
    author["@type"] = "Organization";
    author.name = "Sorumatik Academic Team (Academic_Advisor)";
    author.url = EXPERT_ABOUT_URL;
  } else if (typeof author.url === "string" && author.url.includes("/u/")) {
    delete author.url;
  }
}

const FORMULA_HUB_LINKS = [
  { id: "ounces-cups", label: "Cups to Oz", url: "https://en.sorumatik.co/t/how-many-ounces-in-a-cup-8-fl-oz-free-cups-to-oz-converter/120406" },
  { id: "cylinder-volume", label: "Cylinder Volume", url: "https://en.sorumatik.co/t/cylinder-volume-formula-v-r-h-free-step-by-step-calculator/287062" },
  { id: "sphere-volume", label: "Sphere Volume", url: "https://en.sorumatik.co/t/sphere-volume-formula-v-4-3-r-free-step-by-step-calculator/199397" },
  { id: "pyramid-volume", label: "Pyramid Volume", url: "https://en.sorumatik.co/t/pyramid-volume-formula-v-1-3-lwh-free-step-by-step-calculator/286683" },
  { id: "cone-volume", label: "Cone Volume", url: "https://en.sorumatik.co/t/cone-volume-formula-v-1-3-r-h-free-step-by-step-calculator/286471" },
  { id: "cube-volume", label: "Cube Volume", url: "https://en.sorumatik.co/t/cube-volume-formula-v-a-free-step-by-step-calculator/199293" },
  { id: "prism-volume", label: "Rectangular Prism", url: "https://en.sorumatik.co/t/rectangular-prism-volume-formula-v-lwh-free-calculator/202335" },
  { id: "circle-area", label: "Circle Area", url: "https://en.sorumatik.co/t/circle-area-formula-a-r-free-step-by-step-calculator/323912" },
  { id: "rectangle-area", label: "Rectangle Area", url: "https://en.sorumatik.co/t/rectangle-area-formula-a-l-x-w-free-step-by-step-calculator/201605" },
  { id: "parallelogram-area", label: "Parallelogram Area", url: "https://en.sorumatik.co/t/parallelogram-area-formula-a-b-x-h-free-step-by-step-calculator/40909" },
  { id: "trapezoid-area", label: "Trapezoid Area", url: "https://en.sorumatik.co/t/trapezoid-area-formula-a-1-2-a-b-h-free-step-by-step-calculator/286758" },
  { id: "square-area", label: "Square Area", url: "https://en.sorumatik.co/t/square-area-formula-a-s-free-step-by-step-calculator/198366" },
  { id: "decimal-to-fraction", label: "Decimal to Fraction", url: "https://en.sorumatik.co/t/decimal-to-fraction-converter-step-by-step-gcd-simplifier/92241" },
];

const scheduleIdle = (fn) => {
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(fn, { timeout: 600 });
  } else {
    setTimeout(fn, 1);
  }
};

function mountCalculator(calc) {
  if (document.querySelector(`.sorm-calc-card[data-calc="${calc.id}"]`)) return;
  const target = document.querySelector(".topic-post .cooked");
  if (!target) return;

  const card = document.createElement("section");
  card.className = "sorm-calc-card";
  card.dataset.calc = calc.id;

  const fieldsHtml = calc.fields
    .map((f) => {
      const inputType = f.type || "number";
      const extraAttrs = inputType === "number" ? 'step="any" min="0"' : "";
      return `<div class="sorm-calc-card__field">
          <label for="sorm-${calc.id}-${f.key}">${f.label}</label>
          <input id="sorm-${calc.id}-${f.key}" data-key="${f.key}" type="${inputType}" ${extraAttrs} value="${f.def}">
        </div>`;
    })
    .join("");

  const relatedLinksHtml = FORMULA_HUB_LINKS.filter((l) => l.id !== calc.id)
    .slice(0, 6)
    .map((l) => `<a href="${l.url}">${l.label}</a>`)
    .join(" · ");

  card.innerHTML = `
    <div class="sorm-calc-card__title">${calc.title}</div>
    <div class="sorm-calc-card__formula">${calc.formula}</div>
    <div class="sorm-calc-card__grid">${fieldsHtml}</div>
    <div class="sorm-calc-card__result">
      <strong class="sorm-calc-answer"></strong>
      <div class="sorm-calc-card__steps"></div>
    </div>
    <nav class="sorm-calc-card__links" aria-label="Related math calculators">
      <strong>More Calculators:</strong> ${relatedLinksHtml}
    </nav>
  `;

  let rafPending = false;
  const update = () => {
    rafPending = false;
    const vals = {};
    card.querySelectorAll("input[data-key]").forEach((inp) => {
      if (calc.rawInput) {
        vals[inp.dataset.key] = inp.value;
      } else {
        const num = parseFloat(inp.value);
        vals[inp.dataset.key] = Number.isFinite(num) && num >= 0 ? num : 0;
      }
    });
    const out = calc.compute(vals);
    card.querySelector(".sorm-calc-answer").textContent = out.answer;
    card.querySelector(".sorm-calc-card__steps").textContent = out.steps;
  };

  card.addEventListener("input", () => {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(update);
    }
  });
  update();
  target.appendChild(card);

  upsertJsonLd("sorm-en-calc-schema", {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: calc.title,
    url: window.location.href.split("?")[0],
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    isAccessibleForFree: true,
    inLanguage: "en",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  });
}

function enrichIndonesianMeta(titleText) {
  const cleanTitle = titleText.replace(/\s*-\s*[^-]+-\s*Sorumatik.*$/i, "").trim();
  const meta = document.querySelector('meta[name="description"]');
  if (meta && (!meta.content || meta.content.trim().length < 75)) {
    meta.content = `Pembahasan lengkap, analisis langkah demi langkah, dan referensi jawaban untuk ${cleanTitle} — Panduan Diskusi & Tugas Universitas Terbuka (UT) di Sorumatik.`;
  }
}

function mountIndonesianHubBox(path, titleText) {
  if (document.querySelector(".sorm-id-hub-box")) return;
  const target = document.querySelector(".topic-post .cooked");
  if (!target) return;

  const matchedCourse = UT_COURSE_HUBS.find(
    (h) => h.match.test(path) || h.match.test(titleText)
  );
  const box = document.createElement("aside");
  box.className = "sorm-id-hub-box";

  if (matchedCourse) {
    const linksHtml = matchedCourse.links
      .map((l) => `<a href="${l.url}">${l.label}</a>`)
      .join(" · ");
    box.innerHTML = `<strong>Hub Mata Kuliah — ${matchedCourse.course}:</strong> ${linksHtml}<br><small>Lihat semua mata kuliah di <a href="${UT_HUB_URL}">Indonesian University Study Hub (UT)</a>.</small>`;
  } else {
    box.innerHTML = `<strong>Panduan Universitas Terbuka (UT):</strong> Lihat indeks lengkap pembahasan Diskusi &amp; Tugas per mata kuliah di <a href="${UT_HUB_URL}">Indonesian University Study Hub</a>.`;
  }
  target.appendChild(box);
}

export default apiInitializer("1.8.0", (api) => {
  let isFirstPageView = true;
  api.onPageChange((url, title) => {
    if (isFirstPageView) {
      isFirstPageView = false;
    } else if (window.__sormGaDeferredInit && typeof window.gtag === "function") {
      window.gtag("event", "page_view", {
        page_path: url || window.location.pathname + window.location.search,
        page_title: title || document.title,
      });
    }
    const path = window.location.pathname || "/";
    if (!path.startsWith("/t/")) {
      document.documentElement.lang = "en";
      scheduleIdle(() => upsertJsonLd("sorm-en-calc-schema", null));
      return;
    }

    const titleText = document.title || "";
    const isIndonesian = ID_PATTERN.test(path) || ID_PATTERN.test(titleText);
    const detectedLang = isIndonesian ? "id" : "en";
    document.documentElement.lang = detectedLang;

    scheduleIdle(() => {
      if (isIndonesian) {
        enrichIndonesianMeta(titleText);
      }

      document
        .querySelectorAll('script[type="application/ld+json"]:not(#sorm-en-calc-schema)')
        .forEach((script) => {
          try {
            const json = JSON.parse(script.textContent);
            if (json["@type"] !== "QAPage" || !json.mainEntity) return;
            json.inLanguage = detectedLang;
            const q = json.mainEntity;
            q.inLanguage = detectedLang;
            if (!q.text || !String(q.text).trim()) {
              q.text = q.name || titleText;
            }
            if (q.author) cleanAuthor(q.author);
            const fixList = (list) => {
              if (!list) return;
              (Array.isArray(list) ? list : [list]).forEach((a) => {
                if (a && a.author) cleanAuthor(a.author);
              });
            };
            fixList(q.acceptedAnswer);
            fixList(q.suggestedAnswer);
            script.textContent = JSON.stringify(json);
          } catch (e) {
            // Ignore non-QAPage blocks
          }
        });

      if (isIndonesian) {
        upsertJsonLd("sorm-en-calc-schema", null);
        mountIndonesianHubBox(path, titleText);
        return;
      }
      const matched = CALCULATORS.find(
        (c) => c.match.test(path) || c.match.test(titleText)
      );
      if (matched) {
        mountCalculator(matched);
      } else {
        upsertJsonLd("sorm-en-calc-schema", null);
      }
    });
  });
});
