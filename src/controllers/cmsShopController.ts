import { Request, Response } from 'express';
import * as XLSX from 'xlsx';
import CmsShop, { IShopProduct, IShopProductBadge, IShopProductSpecification } from '../models/CmsShop';

const toProductSlug = (text: string): string =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const defaultCmsShopData = {
  headerSection: {
    title: {
      en: 'Our Products',
      ar: 'منتجاتنا',
    },
    description: {
      en: 'Explore our range of medical equipment and healthcare solutions. Contact our team to request a quote tailored to your requirements.',
      ar: 'استكشف مجموعتنا من المعدات الطبية والحلول الصحية. تواصل مع فريقنا لطلب عرض أسعار مصمم خصيصاً لاحتياجاتك.',
    },
    products: [
      {
        id: 'prod-1',
        slug: 'patient-monitor',
        image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
        ],
        brand: {
          en: 'MedTech',
          ar: 'ميدتك',
        },
        name: {
          en: 'Patient Monitor',
          ar: 'شاشة مراقبة المريض',
        },
        description: {
          en: 'A medical monitoring device designed to track vital signs and support patient observation in clinical environments.',
          ar: 'جهاز مراقبة طبي مصمم لتتبع العلامات الحيوية ودعم ملاحظة المريض في البيئات السريرية.',
        },
        productDescription: {
          en: '<p>A medical monitoring device designed to provide continuous multiparameter monitoring with a user-friendly interface, helping healthcare professionals make faster, more informed clinical decisions.</p><ul><li>High-resolution display for clear waveform visibility</li><li>Multiple parameter monitoring (ECG, SpO2, NIBP, RESP, TEMP)</li><li>Advanced alarm management for patient safety</li><li>Network connectivity (HL7, DICOM)</li><li>Ergonomic and compact clinical design</li></ul>',
          ar: '<p>جهاز مراقبة طبي مصمم لتوفير مراقبة مستمرة متعددة المعايير بواجهة سهلة الاستخدام، مما يساعد المختصين في الرعاية الصحية على اتخاذ قرارات سريرية أسرع وأكثر دقة.</p><ul><li>شاشة عالية الدقة لعرض واضح للموجات الحيوية</li><li>مراقبة متعددة المعايير (ECG, SpO2, NIBP, RESP, TEMP)</li><li>إدارة متقدمة للإنذارات لسلامة المرضى</li><li>اتصال شبكي (HL7, DICOM)</li><li>تصميم سريري مدمج وسهل الاستخدام</li></ul>',
        },
        specifications: [
          { id: 'spec-1-1', label: { en: 'Display', ar: 'الشاشة' }, value: { en: '15.6" TFT LCD', ar: '15.6 بوصة TFT LCD' } },
          { id: 'spec-1-2', label: { en: 'Parameters', ar: 'المعايير' }, value: { en: 'ECG, SpO2, NIBP, RESP, TEMP', ar: 'ECG, SpO2, NIBP, RESP, TEMP' } },
          { id: 'spec-1-3', label: { en: 'Power Supply', ar: 'مصدر الطاقة' }, value: { en: 'AC 100~240V, 50/60Hz', ar: 'AC 100~240V, 50/60Hz' } },
          { id: 'spec-1-4', label: { en: 'Dimensions', ar: 'الأبعاد' }, value: { en: '380 x 280 x 180 mm', ar: '380 × 280 × 180 مم' } },
          { id: 'spec-1-5', label: { en: 'Weight', ar: 'الوزن' }, value: { en: '6.5 kg', ar: '6.5 كجم' } },
        ],
        badges: [
          { id: 'b1-1', en: 'CE Certified', ar: 'معتمد من CE' },
          { id: 'b1-2', en: 'FDA Registered', ar: 'مسجل لدى FDA' },
          { id: 'b1-3', en: 'ISO Certified', ar: 'معتمد من ISO' },
        ],
        categories: ['Medical Equipment', 'Patient Monitoring'],
        categoriesAr: ['المعدات الطبية', 'مراقبة المرضى'],
        category: 'Medical Equipment',
        categoryAr: 'المعدات الطبية',
        countryOfOrigin: 'Germany',
        certifications: ['CE', 'FDA', 'ISO'],
        productType: 'Medical device',
        productTypeAr: 'أجهزة طبية',
        pricingType: 'Quote Only',
        priceUsd: '',
        manufacturer: 'MedTech',
        manufacturerAr: 'ميدتك',
        verificationRequired: true,
        isPharmaceutical: false,
        mohRegistrationNo: '',
        genericName: '',
        dosageForm: '',
        dosageFormStrength: '',
        warranty: '2 Years Manufacturer Warranty & 24/7 Technical Support',
        division: 'Medics Innovator',
        buttonText: {
          en: 'Request a Quote',
          ar: 'طلب عرض أسعار',
        },
        buttonUrl: '/contact',
      },
      {
        id: 'prod-2',
        slug: 'digital-ultrasound-system',
        image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
        ],
        brand: {
          en: 'SonoCare',
          ar: 'سونوكير',
        },
        name: {
          en: 'Digital Ultrasound System',
          ar: 'نظام الموجات فوق الصوتية الرقمي',
        },
        description: {
          en: 'An ultrasound imaging system designed to support diagnostic examinations in hospitals and healthcare facilities.',
          ar: 'نظام تصوير بالموجات فوق الصوتية مصمم لدعم الفحوصات التشخيصية في المستشفيات والمنشآت الصحية.',
        },
        productDescription: {
          en: '<p>A high-definition digital ultrasound imaging platform engineered to deliver exceptional clarity across radiology, cardiology, and point-of-care diagnostics.</p><ul><li>High-resolution color Doppler imaging</li><li>Ergonomic articulated monitor arm</li><li>Multi-transducer probe connectivity</li><li>Integrated DICOM archiving and export</li></ul>',
          ar: '<p>منصة تصوير رقمية عالية الدقة بالموجات فوق الصوتية مصممة لتقديم وضوح استثنائي في الأشعة والقلب والتشخيص السريري.</p><ul><li>تصوير دوبلر ملون عالي الدقة</li><li>ذراع شاشة مرن ومريح</li><li>دعم متعدد لمجسات الفحص</li><li>أرشفة وتصدير متكامل بنظام DICOM</li></ul>',
        },
        specifications: [
          { id: 'spec-2-1', label: { en: 'Display', ar: 'الشاشة' }, value: { en: '21.5" Full HD LED', ar: '21.5 بوصة Full HD LED' } },
          { id: 'spec-2-2', label: { en: 'Imaging Modes', ar: 'أوضاع التصوير' }, value: { en: 'B, M, Color Doppler, PW, CW', ar: 'B, M, دوبلر ملون, PW, CW' } },
          { id: 'spec-2-3', label: { en: 'Probe Ports', ar: 'منافذ المجسات' }, value: { en: '4 Active Ports', ar: '4 منافذ نشطة' } },
          { id: 'spec-2-4', label: { en: 'Power Supply', ar: 'مصدر الطاقة' }, value: { en: 'AC 100~240V, 50/60Hz', ar: 'AC 100~240V, 50/60Hz' } },
        ],
        badges: [
          { id: 'b2-1', en: 'CE Certified', ar: 'معتمد من CE' },
          { id: 'b2-2', en: 'ISO Certified', ar: 'معتمد من ISO' },
        ],
        categories: ['Medical Equipment', 'Ultrasound & Diagnostics'],
        categoriesAr: ['المعدات الطبية', 'الموجات فوق الصوتية والتشخيص'],
        category: 'Medical Equipment',
        categoryAr: 'المعدات الطبية',
        countryOfOrigin: 'Japan',
        certifications: ['CE', 'ISO'],
        productType: 'Medical device',
        productTypeAr: 'أجهزة طبية',
        pricingType: 'Quote Only',
        priceUsd: '',
        manufacturer: 'SonoCare',
        manufacturerAr: 'سونوكير',
        verificationRequired: true,
        isPharmaceutical: false,
        mohRegistrationNo: '',
        genericName: '',
        dosageForm: '',
        dosageFormStrength: '',
        warranty: '3 Years On-site Warranty & Calibration Included',
        division: 'Medics Innovator',
        buttonText: {
          en: 'Request a Quote',
          ar: 'طلب عرض أسعار',
        },
        buttonUrl: '/contact',
      },
      {
        id: 'prod-3',
        slug: 'infusion-pump',
        image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
        ],
        brand: {
          en: 'CareFlow',
          ar: 'كيرفلو',
        },
        name: {
          en: 'Infusion Pump',
          ar: 'مضخة الحقن الوريدي',
        },
        description: {
          en: 'A medical device designed for the controlled delivery of fluids and medications in clinical settings.',
          ar: 'جهاز طبي مصمم للحقن الدقيق والمتحكم فيه للسوائل والأدوية في البيئات السريرية.',
        },
        productDescription: {
          en: '<p>A precision volumetric infusion pump built for ICU, surgical, and general ward fluid administration with intelligent occlusion detection and drug library safety.</p><ul><li>Micro-precision flow rate control (0.1 – 1200 ml/h)</li><li>Dual-CPU safety monitoring architecture</li><li>Air-in-line and dynamic pressure occlusion detection</li><li>Rechargeable backup battery for patient transport</li></ul>',
          ar: '<p>مضخة حقن وريدي حجمية عالية الدقة مصممة للعناية المركزة وغرف العمليات والأقسام العامة مع كشف ذكي للانسداد ومكتبة أدوية آمنة.</p><ul><li>تحكم دقيق في معدل التدفق (0.1 – 1200 مل/ساعة)</li><li>بنية مراقبة أمان ثنائية المعالج</li><li>كشف فقاعات الهواء وضغط الانسداد الديناميكي</li><li>بطارية احتياطية قابلة لإعادة الشحن لنقل المرضى</li></ul>',
        },
        specifications: [
          { id: 'spec-3-1', label: { en: 'Flow Rate Range', ar: 'نطاق معدل التدفق' }, value: { en: '0.1 – 1200 ml/h', ar: '0.1 – 1200 مل/ساعة' } },
          { id: 'spec-3-2', label: { en: 'Accuracy', ar: 'الدقة' }, value: { en: '±5%', ar: '±5%' } },
          { id: 'spec-3-3', label: { en: 'Battery Life', ar: 'عمر البطارية' }, value: { en: 'Up to 6 hours', ar: 'حتى 6 ساعات' } },
          { id: 'spec-3-4', label: { en: 'Weight', ar: 'الوزن' }, value: { en: '2.1 kg', ar: '2.1 كجم' } },
        ],
        badges: [
          { id: 'b3-1', en: 'CE Certified', ar: 'معتمد من CE' },
          { id: 'b3-2', en: 'FDA Registered', ar: 'مسجل لدى FDA' },
        ],
        categories: ['Healthcare Solutions', 'Infusion & ICU'],
        categoriesAr: ['حلول الرعاية الصحية', 'التسريب الوريدي والعناية المركزة'],
        category: 'Healthcare Solutions',
        categoryAr: 'حلول الرعاية الصحية',
        countryOfOrigin: 'USA',
        certifications: ['CE', 'FDA'],
        productType: 'Medical device',
        productTypeAr: 'أجهزة طبية',
        pricingType: 'Quote Only',
        priceUsd: '',
        manufacturer: 'CareFlow',
        manufacturerAr: 'كيرفلو',
        verificationRequired: true,
        isPharmaceutical: false,
        mohRegistrationNo: '',
        genericName: '',
        dosageForm: '',
        dosageFormStrength: '',
        warranty: '2 Years Standard Warranty',
        division: 'Medics Innovator',
        buttonText: {
          en: 'Request a Quote',
          ar: 'طلب عرض أسعار',
        },
        buttonUrl: '/contact',
      },
    ],
  },
};

const normalizeFilterToken = (text: string): string =>
  (text || '')
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[-\s_]+/g, ' ');

const parseStringList = (val: unknown): string[] => {
  if (Array.isArray(val)) {
    return Array.from(
      new Set(val.map((item) => String(item || '').trim()).filter(Boolean))
    );
  }
  if (typeof val === 'string') {
    return Array.from(
      new Set(
        val
          .split(/[,|\n]/)
          .map((item) => item.trim())
          .filter(Boolean)
      )
    );
  }
  return [];
};

const parseBooleanFlag = (val: unknown): boolean => {
  if (typeof val === 'boolean') return val;
  if (typeof val === 'number') return val !== 0;
  if (typeof val === 'string') {
    return /^(true|yes|1|y)$/i.test(val.trim());
  }
  return false;
};

const isMeaningfulPharmaValue = (val: unknown): boolean => {
  const s = String(val || '').trim();
  return Boolean(s && !/^(n\/?a|none|null|-+)$/i.test(s));
};

const isLegacyPricingTypeValue = (val: unknown): boolean => {
  const norm = normalizeFilterToken(String(val || ''));
  return norm === 'quote only' || norm === 'fixed price';
};

const inferDefaultProductType = (raw: Partial<IShopProduct>): string => {
  const hasMeaningfulDosage = isMeaningfulPharmaValue(raw?.dosageForm || raw?.dosageFormStrength);
  const cats = parseStringList(raw?.categories);
  if (raw?.category) cats.push(String(raw.category));
  const hasPharmaCategory = cats.some((c) => /pharma/i.test(c));

  if (hasMeaningfulDosage || hasPharmaCategory || computeIsPharmaceutical(raw)) {
    return 'Medicine';
  }
  const textHints = [raw?.division, ...cats].filter(Boolean).join(' ');
  if (/suppl/i.test(textHints)) {
    return 'Supplies';
  }
  return 'Medical device';
};

const resolvePricingType = (raw: Partial<IShopProduct>): string => {
  const explicitPricing = String(raw?.pricingType || '').trim();
  if (explicitPricing) return explicitPricing;
  const legacyType = String(raw?.productType || '').trim();
  if (isLegacyPricingTypeValue(legacyType)) return legacyType;
  return 'Quote Only';
};

const resolveCatalogProductType = (raw: Partial<IShopProduct>): string => {
  const currentType = String(raw?.productType || '').trim();
  if (currentType && !isLegacyPricingTypeValue(currentType)) {
    return currentType;
  }
  return inferDefaultProductType(raw);
};

export const getProductManufacturer = (prod: Partial<IShopProduct>): string =>
  String(prod?.manufacturer || prod?.brand?.en || prod?.brand?.ar || '').trim();

export const getProductManufacturerAr = (prod: Partial<IShopProduct>): string =>
  String(prod?.manufacturerAr || prod?.brand?.ar || prod?.manufacturer || prod?.brand?.en || '').trim();

export const getProductDosageForm = (prod: Partial<IShopProduct>): string => {
  const raw = String(prod?.dosageForm || prod?.dosageFormStrength || '').trim();
  return isMeaningfulPharmaValue(raw) ? raw : '';
};

const PRODUCT_TYPE_AR_MAP: Record<string, string> = {
  medicine: 'أدوية',
  'medical device': 'أجهزة طبية',
  supplies: 'مستلزمات طبية',
};

const DIVISION_AR_MAP: Record<string, string> = {
  'projects innovator': 'مبتكر المشاريع',
  attractive: 'أتراكتيف',
  'medics innovator': 'مبتكر الطب',
};

const CATEGORY_AR_MAP: Record<string, string> = {
  antibiotics: 'المضادات الحيوية',
  'central nervous system': 'الجهاز العصبي المركزي',
  corticosteroids: 'الكورتيكوستيرويدات',
  'ent & respiratory': 'الأنف والأذن والحنجرة والجهاز التنفسي',
  gastrointestinal: 'الجهاز الهضمي',
  'haematology & anticoagulants': 'أمراض الدم ومضادات التخثر',
  'point of care & monitoring devices': 'أجهزة الفحص والمراقبة السريرية',
  'medical equipment': 'المعدات الطبية',
  'patient monitoring': 'مراقبة المرضى',
  'ultrasound & diagnostics': 'الموجات فوق الصوتية والتشخيص',
  'healthcare solutions': 'حلول الرعاية الصحية',
  'infusion & icu': 'التسريب الوريدي والعناية المركزة',
};

const DOSAGE_PREFIX_AR: Array<[RegExp, string]> = [
  [/^Powder for oral suspension\b/i, 'مسحوق للمعلق الفموي'],
  [/^Powder for injection\b/i, 'مسحوق للحقن'],
  [/^Injectable suspension\b/i, 'معلق للحقن'],
  [/^Nasal spray\b/i, 'بخاخ للأنف'],
  [/^Tablets\b/i, 'أقراص'],
  [/^Tablet\b/i, 'أقراص'],
  [/^Capsules\b/i, 'كبسولات'],
  [/^Capsule\b/i, 'كبسولة'],
  [/^Infusion\b/i, 'محلول وريدي'],
  [/^Injection\b/i, 'حقن'],
  [/^Syrup\b/i, 'شراب'],
  [/^Cream\b/i, 'كريم'],
  [/^Ointment\b/i, 'مرهم'],
  [/^Drops\b/i, 'قطرات'],
  [/^Solution\b/i, 'محلول'],
];

const translateDosageFallbackAr = (dosageEn: string): string => {
  const cleaned = dosageEn.trim();
  if (!cleaned) return '';
  for (const [pattern, arPrefix] of DOSAGE_PREFIX_AR) {
    if (pattern.test(cleaned)) {
      return cleaned.replace(pattern, arPrefix);
    }
  }
  return cleaned;
};

const resolveCategoryArLabel = (en: string, explicitAr?: string): string => {
  const trimmed = String(explicitAr || '').trim();
  if (trimmed) return trimmed;
  return CATEGORY_AR_MAP[normalizeFilterToken(en)] || en;
};

const resolveProductTypeArLabel = (en: string, explicitAr?: string): string => {
  const trimmed = String(explicitAr || '').trim();
  if (trimmed) return trimmed;
  return PRODUCT_TYPE_AR_MAP[normalizeFilterToken(en)] || en;
};

export const getProductDosageFormAr = (prod: Partial<IShopProduct>): string => {
  const explicit = String(prod?.dosageFormAr || prod?.dosageFormStrengthAr || '').trim();
  if (isMeaningfulPharmaValue(explicit)) return explicit;
  const enVal = getProductDosageForm(prod);
  return enVal ? translateDosageFallbackAr(enVal) : '';
};

const resolveDivisionArLabel = (en: string): string => {
  const trimmed = String(en || '').trim();
  if (!trimmed) return '';
  return DIVISION_AR_MAP[normalizeFilterToken(trimmed)] || trimmed;
};

const parseShopLang = (rawLang?: unknown): 'en' | 'ar' => {
  const s = String(rawLang || '').trim().toLowerCase();
  return s === 'ar' || s.startsWith('ar-') ? 'ar' : 'en';
};

export const computeIsPharmaceutical = (raw: Partial<IShopProduct>): boolean => {
  if (
    raw?.isPharmaceutical !== undefined &&
    raw?.isPharmaceutical !== null &&
    String(raw.isPharmaceutical).trim() !== ''
  ) {
    return parseBooleanFlag(raw.isPharmaceutical);
  }
  const hasPharmaDetails =
    isMeaningfulPharmaValue(raw?.mohRegistrationNo) ||
    isMeaningfulPharmaValue(raw?.genericName) ||
    isMeaningfulPharmaValue(raw?.dosageForm || raw?.dosageFormStrength);
  const cats = parseStringList(raw?.categories);
  if (raw?.category) cats.push(String(raw.category));
  const hasPharmaCategory = cats.some((c) => /pharma/i.test(c));
  const isMedicineType = normalizeFilterToken(String(raw?.productType || '')) === 'medicine';
  return hasPharmaDetails || hasPharmaCategory || isMedicineType;
};

const serializeShopProduct = (prod: any): IShopProduct => {
  const plain = typeof prod?.toObject === 'function' ? prod.toObject() : { ...(prod || {}) };
  const productType = resolveCatalogProductType(plain);
  const productTypeAr = resolveProductTypeArLabel(productType, plain?.productTypeAr);
  const manufacturer = getProductManufacturer(plain);
  const manufacturerAr = getProductManufacturerAr(plain);
  const pricingType = resolvePricingType(plain);
  const dosageForm = getProductDosageForm(plain);
  const dosageFormAr = getProductDosageFormAr(plain);
  const cats = parseStringList(plain?.categories);
  if (cats.length === 0 && plain?.category) {
    cats.push(String(plain.category).trim());
  }
  const rawCatsAr = Array.isArray(plain?.categoriesAr) ? plain.categoriesAr : [];
  const categoriesAr = cats.map((c, idx) =>
    resolveCategoryArLabel(c, rawCatsAr[idx] || (idx === 0 ? plain?.categoryAr : ''))
  );
  return {
    ...plain,
    categories: cats,
    categoriesAr,
    category: plain?.category || cats[0] || '',
    categoryAr: resolveCategoryArLabel(plain?.category || cats[0] || '', plain?.categoryAr || categoriesAr[0]),
    productType,
    productTypeAr,
    pricingType,
    manufacturer,
    manufacturerAr,
    genericNameAr: String(plain?.genericNameAr || '').trim(),
    dosageForm,
    dosageFormAr,
    dosageFormStrengthAr: String(plain?.dosageFormStrengthAr || dosageFormAr || '').trim(),
    isPharmaceutical: computeIsPharmaceutical({ ...plain, productType }),
  };
};

export interface IShopFilterOption {
  value: string;
  label: string;
  en: string;
  ar: string;
  labelEn: string;
  labelAr: string;
  labels: { en: string; ar: string };
  count: number;
}

const buildFilterOptionList = (
  products: IShopProduct[],
  extractValues: (prod: IShopProduct) => Array<{ value: string; labelEn?: string; labelAr?: string }>,
  lang: 'en' | 'ar' = 'en'
): IShopFilterOption[] => {
  const map = new Map<string, IShopFilterOption>();
  for (const prod of products) {
    const seenForProduct = new Set<string>();
    for (const item of extractValues(prod)) {
      const value = String(item.value || '').trim();
      if (!value) continue;
      const key = normalizeFilterToken(value);
      if (!key || seenForProduct.has(key)) continue;
      seenForProduct.add(key);
      const enText = String(item.labelEn || value).trim() || value;
      const arText = String(item.labelAr || enText).trim() || enText;
      if (!map.has(key)) {
        map.set(key, {
          value,
          label: lang === 'ar' ? arText : enText,
          en: enText,
          ar: arText,
          labelEn: enText,
          labelAr: arText,
          labels: { en: enText, ar: arText },
          count: 0,
        });
      }
      const entry = map.get(key)!;
      entry.count += 1;
      if (entry.ar === entry.en && arText !== enText) {
        entry.ar = arText;
        entry.labelAr = arText;
        entry.labels.ar = arText;
        entry.label = lang === 'ar' ? arText : entry.en;
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => a.en.localeCompare(b.en));
};

export const extractShopDivisions = (products: IShopProduct[] = []) =>
  buildFilterOptionList(products, (prod) =>
    prod?.division
      ? [{ value: prod.division, labelEn: prod.division, labelAr: resolveDivisionArLabel(prod.division) }]
      : []
  ).map((item) => ({
    division: item.value,
    labelAr: item.ar,
    labels: item.labels,
    count: item.count,
  }));

export const extractShopCategories = (products: IShopProduct[] = []) =>
  buildFilterOptionList(products, (prod) => {
    const cats = parseStringList(prod?.categories);
    if (cats.length === 0 && prod?.category) {
      cats.push(String(prod.category).trim());
    }
    const catsAr = Array.isArray(prod?.categoriesAr) ? prod.categoriesAr : [];
    return cats.map((c, idx) => ({
      value: c,
      labelEn: c,
      labelAr: resolveCategoryArLabel(c, catsAr[idx] || (idx === 0 ? prod?.categoryAr : '')),
    }));
  }).map((item) => ({
    category: item.value,
    labelAr: item.ar,
    labels: item.labels,
    count: item.count,
  }));

const toLocalizedFilterView = (
  base: {
    categories: IShopFilterOption[];
    productTypes: IShopFilterOption[];
    dosageForms: IShopFilterOption[];
    manufacturers: IShopFilterOption[];
    divisions: IShopFilterOption[];
  },
  targetLang: 'en' | 'ar'
) => {
  const localizeList = (list: IShopFilterOption[]) =>
    list.map((opt) => ({
      ...opt,
      label: targetLang === 'ar' ? opt.ar : opt.en,
    }));

  const categories = localizeList(base.categories);
  const productTypes = localizeList(base.productTypes);
  const dosageForms = localizeList(base.dosageForms);
  const manufacturers = localizeList(base.manufacturers);
  const divisions = localizeList(base.divisions);

  return {
    categories,
    productTypes,
    dosageForms,
    manufacturers,
    divisions,
    categoryTags: categories.map((x) => x.label),
    productTypeTags: productTypes.map((x) => x.label),
    dosageFormTags: dosageForms.map((x) => x.label),
    manufacturerTags: manufacturers.map((x) => x.label),
    divisionTags: divisions.map((x) => x.label),
  };
};

export const extractShopFilterOptions = (
  products: IShopProduct[] = [],
  lang: 'en' | 'ar' = 'en'
) => {
  const categories = buildFilterOptionList(
    products,
    (prod) => {
      const cats = parseStringList(prod?.categories);
      if (cats.length === 0 && prod?.category) {
        cats.push(String(prod.category).trim());
      }
      const catsAr = Array.isArray(prod?.categoriesAr) ? prod.categoriesAr : [];
      return cats.map((c, idx) => ({
        value: c,
        labelEn: c,
        labelAr: resolveCategoryArLabel(c, catsAr[idx] || (idx === 0 ? prod?.categoryAr : '')),
      }));
    },
    lang
  );

  const productTypes = buildFilterOptionList(
    products,
    (prod) => {
      const pt = resolveCatalogProductType(prod);
      return pt
        ? [
            {
              value: pt,
              labelEn: pt,
              labelAr: resolveProductTypeArLabel(pt, prod?.productTypeAr),
            },
          ]
        : [];
    },
    lang
  );

  const dosageForms = buildFilterOptionList(
    products,
    (prod) => {
      const df = getProductDosageForm(prod);
      return df
        ? [
            {
              value: df,
              labelEn: df,
              labelAr: getProductDosageFormAr(prod) || df,
            },
          ]
        : [];
    },
    lang
  );

  const manufacturers = buildFilterOptionList(
    products,
    (prod) => {
      const m = getProductManufacturer(prod);
      const mAr = getProductManufacturerAr(prod);
      return m ? [{ value: m, labelEn: m, labelAr: mAr || m }] : [];
    },
    lang
  );

  const divisions = buildFilterOptionList(
    products,
    (prod) =>
      prod?.division
        ? [
            {
              value: prod.division,
              labelEn: prod.division,
              labelAr: resolveDivisionArLabel(prod.division),
            },
          ]
        : [],
    lang
  );

  const enView = toLocalizedFilterView(
    { categories, productTypes, dosageForms, manufacturers, divisions },
    'en'
  );
  const arView = toLocalizedFilterView(
    { categories, productTypes, dosageForms, manufacturers, divisions },
    'ar'
  );

  return {
    lang,
    categories,
    productTypes,
    dosageForms,
    manufacturers,
    divisions,
    categoryTags: lang === 'ar' ? arView.categoryTags : enView.categoryTags,
    categoryTagsEn: enView.categoryTags,
    categoryTagsAr: arView.categoryTags,
    productTypeTags: lang === 'ar' ? arView.productTypeTags : enView.productTypeTags,
    productTypeTagsEn: enView.productTypeTags,
    productTypeTagsAr: arView.productTypeTags,
    dosageFormTags: lang === 'ar' ? arView.dosageFormTags : enView.dosageFormTags,
    dosageFormTagsEn: enView.dosageFormTags,
    dosageFormTagsAr: arView.dosageFormTags,
    manufacturerTags: lang === 'ar' ? arView.manufacturerTags : enView.manufacturerTags,
    manufacturerTagsEn: enView.manufacturerTags,
    manufacturerTagsAr: arView.manufacturerTags,
    divisionTags: lang === 'ar' ? arView.divisionTags : enView.divisionTags,
    divisionTagsEn: enView.divisionTags,
    divisionTagsAr: arView.divisionTags,
    en: enView,
    ar: arView,
  };
};

const parseMultiFilterTokens = (raw?: string | string[]): string[] => {
  const rawItems = Array.isArray(raw) ? raw : typeof raw === 'string' ? raw.split(',') : [];
  return Array.from(
    new Set(
      rawItems
        .map((v) => normalizeFilterToken(String(v || '')))
        .filter((token) => token && token !== 'all' && token !== '*')
    )
  );
};

export const filterShopProductsList = (
  products: IShopProduct[] = [],
  filters: {
    division?: string | string[];
    category?: string | string[];
    productType?: string | string[];
    dosageForm?: string | string[];
    manufacturer?: string | string[];
    search?: string;
  }
): IShopProduct[] => {
  const divisionTokens = parseMultiFilterTokens(filters.division);
  const categoryTokens = parseMultiFilterTokens(filters.category);
  const typeTokens = parseMultiFilterTokens(filters.productType);
  const dosageTokens = parseMultiFilterTokens(filters.dosageForm);
  const manufacturerTokens = parseMultiFilterTokens(filters.manufacturer);

  const searchRaw = filters.search ? String(filters.search).trim().toLowerCase() : '';

  return products.filter((prod) => {
    if (divisionTokens.length > 0) {
      const divCandidates = [prod?.division, resolveDivisionArLabel(prod?.division || '')]
        .map((v) => normalizeFilterToken(String(v || '')))
        .filter(Boolean);
      const matchesDiv = divCandidates.some((prodDiv) =>
        divisionTokens.some((t) => prodDiv === t || prodDiv.includes(t) || t.includes(prodDiv))
      );
      if (!matchesDiv) return false;
    }

    if (categoryTokens.length > 0) {
      const cats = parseStringList(prod?.categories);
      if (prod?.category) cats.push(prod.category);
      const rawCatsAr = Array.isArray(prod?.categoriesAr) ? prod.categoriesAr : [];
      const catCandidates = [
        ...cats,
        ...rawCatsAr,
        prod?.categoryAr,
        ...cats.map((c, idx) =>
          resolveCategoryArLabel(c, rawCatsAr[idx] || (idx === 0 ? prod?.categoryAr : ''))
        ),
      ]
        .map((c) => normalizeFilterToken(String(c || '')))
        .filter(Boolean);
      const matchesCat = catCandidates.some((c) => categoryTokens.includes(c));
      if (!matchesCat) return false;
    }

    if (typeTokens.length > 0) {
      const ptEn = resolveCatalogProductType(prod);
      const ptAr = resolveProductTypeArLabel(ptEn, prod?.productTypeAr);
      const ptCandidates = [ptEn, ptAr]
        .map((v) => normalizeFilterToken(String(v || '')))
        .filter(Boolean);
      if (!ptCandidates.some((v) => typeTokens.includes(v))) {
        return false;
      }
    }

    if (dosageTokens.length > 0) {
      const dfEn = getProductDosageForm(prod);
      const dfAr = getProductDosageFormAr(prod);
      const dfCandidates = [dfEn, dfAr]
        .map((v) => normalizeFilterToken(String(v || '')))
        .filter(Boolean);
      if (!dfCandidates.some((v) => dosageTokens.includes(v))) {
        return false;
      }
    }

    if (manufacturerTokens.length > 0) {
      const candidates = [
        prod?.manufacturer,
        prod?.manufacturerAr,
        prod?.brand?.en,
        prod?.brand?.ar,
      ]
        .map((v) => normalizeFilterToken(String(v || '')))
        .filter(Boolean);
      const matchesMfg = candidates.some((c) => manufacturerTokens.includes(c));
      if (!matchesMfg) return false;
    }

    if (searchRaw) {
      const searchableNames = [
        prod?.name?.en,
        prod?.name?.ar,
        prod?.genericName,
        prod?.genericNameAr,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!searchableNames.includes(searchRaw)) return false;
    }

    return true;
  });
};

const normalizeProductForWrite = (raw: Partial<IShopProduct>, index: number): IShopProduct => {
  const cleanedImages = Array.isArray(raw.images)
    ? raw.images.map((url) => String(url || '').trim()).filter(Boolean)
    : [];

  const primaryImage = cleanedImages[0] || String(raw.image || '').trim();
  const images = cleanedImages.length > 0 ? cleanedImages : primaryImage ? [primaryImage] : [];
  const id = raw.id || `prod-${index + 1}`;
  const slug =
    (raw.slug && toProductSlug(raw.slug)) ||
    (raw.name?.en ? toProductSlug(raw.name.en) : '') ||
    toProductSlug(id);

  const specifications = Array.isArray(raw.specifications)
    ? raw.specifications.map((spec, sIdx) => ({
        id: spec?.id || `spec-${Date.now()}-${sIdx}`,
        label: {
          en: String(spec?.label?.en || ''),
          ar: String(spec?.label?.ar || ''),
        },
        value: {
          en: String(spec?.value?.en || ''),
          ar: String(spec?.value?.ar || ''),
        },
      }))
    : [];

  const categories = parseStringList(raw.categories);
  const singleCategory = String(raw.category || '').trim();
  if (singleCategory && !categories.some((c) => c.toLowerCase() === singleCategory.toLowerCase())) {
    categories.unshift(singleCategory);
  }

  const certifications = parseStringList(raw.certifications);
  const rawBadges = Array.isArray(raw.badges)
    ? raw.badges
        .map((b, bIdx) => ({
          id: b?.id || `b-${Date.now()}-${bIdx}`,
          en: String(b?.en || ''),
          ar: String(b?.ar || ''),
        }))
        .filter((b) => b.en || b.ar)
    : [];

  // Sync certifications and badges cleanly if one is empty
  const finalBadges =
    rawBadges.length > 0
      ? rawBadges
      : certifications.map((cert, idx) => ({
          id: `b-${Date.now()}-${idx}`,
          en: cert,
          ar: cert,
        }));
  const finalCertifications =
    certifications.length > 0
      ? certifications
      : finalBadges.map((b) => b.en).filter(Boolean);

  const categoriesArInput = Array.isArray(raw.categoriesAr)
    ? raw.categoriesAr.map((v) => String(v || '').trim())
    : [];
  const categoriesAr = categories.map((c, idx) =>
    resolveCategoryArLabel(c, categoriesArInput[idx] || (idx === 0 ? raw.categoryAr : ''))
  );

  const brandEn = String(raw.brand?.en || raw.manufacturer || '').trim();
  const brandAr = String(raw.brand?.ar || raw.manufacturerAr || '').trim();
  const dosageRaw = String(raw.dosageFormStrength || raw.dosageForm || '').trim();
  const dosageClean = isMeaningfulPharmaValue(dosageRaw) ? dosageRaw : '';
  const dosageArRaw = String(raw.dosageFormStrengthAr || raw.dosageFormAr || '').trim();
  const dosageArClean = isMeaningfulPharmaValue(dosageArRaw)
    ? dosageArRaw
    : dosageClean
      ? translateDosageFallbackAr(dosageClean)
      : '';
  const resolvedProductType = resolveCatalogProductType(raw);
  const resolvedProductTypeAr = resolveProductTypeArLabel(resolvedProductType, raw.productTypeAr);
  const resolvedPricingType = resolvePricingType(raw);

  return {
    id,
    slug,
    image: primaryImage,
    images,
    brand: {
      en: brandEn,
      ar: brandAr,
    },
    name: {
      en: String(raw.name?.en || ''),
      ar: String(raw.name?.ar || ''),
    },
    description: {
      en: String(raw.description?.en || ''),
      ar: String(raw.description?.ar || ''),
    },
    productDescription: {
      en: String(raw.productDescription?.en || ''),
      ar: String(raw.productDescription?.ar || ''),
    },
    specifications,
    badges: finalBadges,
    categories,
    categoriesAr,
    category: categories[0] || singleCategory,
    categoryAr: categoriesAr[0] || resolveCategoryArLabel(categories[0] || singleCategory, raw.categoryAr),
    countryOfOrigin: String(raw.countryOfOrigin || '').trim(),
    certifications: finalCertifications,
    productType: resolvedProductType,
    productTypeAr: resolvedProductTypeAr,
    pricingType: resolvedPricingType,
    priceUsd: raw.priceUsd !== undefined && raw.priceUsd !== null ? String(raw.priceUsd).trim() : '',
    manufacturer: String(raw.manufacturer || brandEn).trim(),
    manufacturerAr: String(raw.manufacturerAr || brandAr || raw.manufacturer || brandEn).trim(),
    verificationRequired: parseBooleanFlag(raw.verificationRequired),
    isPharmaceutical: computeIsPharmaceutical({ ...raw, productType: resolvedProductType }),
    mohRegistrationNo: String(raw.mohRegistrationNo || '').trim(),
    genericName: String(raw.genericName || '').trim(),
    genericNameAr: String(raw.genericNameAr || '').trim(),
    dosageForm: dosageClean,
    dosageFormAr: dosageArClean,
    dosageFormStrength: dosageRaw,
    dosageFormStrengthAr: dosageArRaw || dosageArClean,
    warranty: String(raw.warranty || '').trim(),
    division: String(raw.division || '').trim(),
    buttonText: {
      en: String(raw.buttonText?.en || 'Request a Quote'),
      ar: String(raw.buttonText?.ar || 'طلب عرض أسعار'),
    },
    buttonUrl: String(raw.buttonUrl || '/contact'),
  };
};

const loadAndMigrateShopDoc = async () => {
  let shopDoc = await CmsShop.findOne();

  if (!shopDoc) {
    shopDoc = new CmsShop(defaultCmsShopData);
    await shopDoc.save();
    return shopDoc;
  }

  let modified = false;

  if (!shopDoc.headerSection) {
    shopDoc.headerSection = defaultCmsShopData.headerSection;
    modified = true;
  } else {
    if (!shopDoc.headerSection.title || (!shopDoc.headerSection.title.en && !shopDoc.headerSection.title.ar)) {
      shopDoc.headerSection.title = defaultCmsShopData.headerSection.title;
      modified = true;
    }
    if (!shopDoc.headerSection.description || (!shopDoc.headerSection.description.en && !shopDoc.headerSection.description.ar)) {
      shopDoc.headerSection.description = defaultCmsShopData.headerSection.description;
      modified = true;
    }
    if (!shopDoc.headerSection.products || shopDoc.headerSection.products.length === 0) {
      shopDoc.headerSection.products = defaultCmsShopData.headerSection.products;
      modified = true;
    } else {
      shopDoc.headerSection.products = shopDoc.headerSection.products.map((prod, idx) => {
        const defaultMatch = defaultCmsShopData.headerSection.products.find((d) => d.id === prod.id);
        const rawObj = typeof (prod as any).toObject === 'function' ? (prod as any).toObject() : prod;

        const existingImages = Array.isArray(rawObj.images)
          ? rawObj.images.map((u: string) => String(u || '').trim()).filter(Boolean)
          : [];
        let nextImages = existingImages;
        if (existingImages.length === 0) {
          if (rawObj.image) {
            nextImages = defaultMatch?.images?.length ? defaultMatch.images : [rawObj.image];
          }
          modified = true;
        }

        let nextSlug = rawObj.slug;
        if (!nextSlug) {
          nextSlug = defaultMatch?.slug || toProductSlug(rawObj.name?.en || '') || rawObj.id || `prod-${idx + 1}`;
          modified = true;
        }

        let nextProductDesc = rawObj.productDescription;
        if (!nextProductDesc || (!nextProductDesc.en && !nextProductDesc.ar)) {
          if (defaultMatch?.productDescription) {
            nextProductDesc = defaultMatch.productDescription;
            modified = true;
          } else if (rawObj.description?.en || rawObj.description?.ar) {
            nextProductDesc = {
              en: rawObj.description?.en ? `<p>${rawObj.description.en}</p>` : '',
              ar: rawObj.description?.ar ? `<p>${rawObj.description.ar}</p>` : '',
            };
            modified = true;
          } else {
            nextProductDesc = { en: '', ar: '' };
          }
        }

        let nextSpecs = rawObj.specifications;
        if (!Array.isArray(nextSpecs) || (nextSpecs.length === 0 && defaultMatch?.specifications?.length)) {
          if (!Array.isArray(rawObj.specifications) || rawObj.specifications.length === 0) {
            nextSpecs = defaultMatch?.specifications || [];
            if (nextSpecs.length > 0) modified = true;
          }
        }

        let nextDivision = rawObj.division;
        if (nextDivision === undefined && defaultMatch?.division) {
          nextDivision = defaultMatch.division;
          modified = true;
        }

        let nextCategories = rawObj.categories;
        if ((!Array.isArray(nextCategories) || nextCategories.length === 0) && defaultMatch?.categories?.length) {
          nextCategories = defaultMatch.categories;
          modified = true;
        }

        // Migrate legacy productType ('Quote Only' | 'Fixed Price') to pricingType
        const rawPt = String(rawObj.productType || '').trim();
        let nextPricingType = String(rawObj.pricingType || '').trim();
        let nextProductType = rawPt;
        if (isLegacyPricingTypeValue(rawPt)) {
          if (!nextPricingType) {
            nextPricingType = rawPt;
          }
          nextProductType = defaultMatch?.productType || inferDefaultProductType(rawObj);
          modified = true;
        } else {
          if (!nextPricingType) {
            nextPricingType = defaultMatch?.pricingType || 'Quote Only';
            modified = true;
          }
          if (!nextProductType) {
            nextProductType = defaultMatch?.productType || inferDefaultProductType(rawObj);
            modified = true;
          }
        }

        // Fix products previously defaulted to 'Medical device' + isPharmaceutical=false when they have a meaningful dosage form
        if (
          nextProductType === 'Medical device' &&
          isMeaningfulPharmaValue(rawObj.dosageForm || rawObj.dosageFormStrength)
        ) {
          nextProductType = 'Medicine';
          modified = true;
        }

        const nextManufacturer = getProductManufacturer(rawObj);
        if (rawObj.manufacturer === undefined && nextManufacturer) {
          modified = true;
        }

        const nextDosageForm = getProductDosageForm(rawObj);
        if (rawObj.dosageForm === undefined && nextDosageForm) {
          modified = true;
        }

        const nextIsPharma =
          nextProductType.toLowerCase() === 'medicine'
            ? true
            : computeIsPharmaceutical({ ...rawObj, productType: nextProductType });
        if (rawObj.isPharmaceutical === undefined || rawObj.isPharmaceutical !== nextIsPharma) {
          modified = true;
        }

        return {
          ...rawObj,
          slug: nextSlug,
          image: nextImages[0] || rawObj.image || '',
          images: nextImages,
          productDescription: nextProductDesc,
          specifications: nextSpecs || [],
          division: nextDivision ?? '',
          categories: Array.isArray(nextCategories) ? nextCategories : [],
          category: rawObj.category || (Array.isArray(nextCategories) ? nextCategories[0] : '') || '',
          countryOfOrigin: rawObj.countryOfOrigin ?? defaultMatch?.countryOfOrigin ?? '',
          certifications:
            Array.isArray(rawObj.certifications) && rawObj.certifications.length > 0
              ? rawObj.certifications
              : defaultMatch?.certifications || [],
          productType: nextProductType,
          pricingType: nextPricingType,
          priceUsd: rawObj.priceUsd ?? defaultMatch?.priceUsd ?? '',
          manufacturer: nextManufacturer,
          verificationRequired:
            rawObj.verificationRequired !== undefined
              ? Boolean(rawObj.verificationRequired)
              : defaultMatch?.verificationRequired ?? false,
          isPharmaceutical: nextIsPharma,
          mohRegistrationNo: rawObj.mohRegistrationNo ?? defaultMatch?.mohRegistrationNo ?? '',
          genericName: rawObj.genericName ?? defaultMatch?.genericName ?? '',
          dosageForm: nextDosageForm,
          dosageFormStrength: rawObj.dosageFormStrength ?? defaultMatch?.dosageFormStrength ?? '',
          warranty: rawObj.warranty ?? defaultMatch?.warranty ?? '',
        };
      });
    }
  }

  if (modified) {
    shopDoc.markModified('headerSection');
    await shopDoc.save();
  }

  return shopDoc;
};

const extractShopFilterParams = (req: Request) => {
  const pick = (key: string) => {
    const qVal = req.query?.[key];
    if (qVal !== undefined && qVal !== '') return qVal as string | string[];
    const bVal = req.body?.[key];
    if (bVal !== undefined && bVal !== '') return bVal as string | string[];
    return undefined;
  };

  return {
    search: String(pick('search') ?? pick('q') ?? ''),
    category: pick('category') ?? pick('categories') ?? 'all',
    productType: pick('productType') ?? pick('type') ?? 'all',
    dosageForm: pick('dosageForm') ?? pick('dosageFormStrength') ?? pick('dosage') ?? 'all',
    manufacturer: pick('manufacturer') ?? pick('brand') ?? 'all',
    division: pick('division') ?? 'all',
  };
};

const paginateShopProducts = <T>(products: T[], req: Request) => {
  const rawPage = req.query?.page ?? req.body?.page;
  const rawLimit =
    req.query?.limit ??
    req.body?.limit ??
    req.query?.pageSize ??
    req.body?.pageSize ??
    req.query?.perPage ??
    req.body?.perPage;

  const hasPageParam = rawPage !== undefined && rawPage !== null && String(rawPage).trim() !== '';
  const hasLimitParam = rawLimit !== undefined && rawLimit !== null && String(rawLimit).trim() !== '';
  const isPaginated = hasPageParam || hasLimitParam;

  const totalItems = products.length;

  if (!isPaginated) {
    return {
      items: products,
      pagination: {
        page: 1,
        limit: totalItems,
        total: totalItems,
        totalItems,
        totalPages: totalItems > 0 ? 1 : 0,
        count: totalItems,
        hasNextPage: false,
        hasPrevPage: false,
        nextPage: null,
        prevPage: null,
        isPaginated: false,
      },
    };
  }

  const parsedPage = Number.parseInt(String(rawPage ?? '1'), 10);
  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const parsedLimit = Number.parseInt(String(rawLimit ?? '12'), 10);
  const limit = Number.isFinite(parsedLimit) && parsedLimit > 0 ? Math.min(parsedLimit, 200) : 12;

  const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / limit);
  const startIndex = (page - 1) * limit;
  const items = products.slice(startIndex, startIndex + limit);

  return {
    items,
    pagination: {
      page,
      limit,
      total: totalItems,
      totalItems,
      totalPages,
      count: items.length,
      hasNextPage: totalPages > 0 && page < totalPages,
      hasPrevPage: page > 1 && totalPages > 0,
      nextPage: totalPages > 0 && page < totalPages ? page + 1 : null,
      prevPage: page > 1 && totalPages > 0 ? page - 1 : null,
      isPaginated: true,
    },
  };
};

// GET /api/cms/shop (supports optional ?search=&category=&productType=&dosageForm=&manufacturer=&division=&page=&limit=)
export const getCmsShop = async (req: Request, res: Response): Promise<void> => {
  try {
    const shopDoc = await loadAndMigrateShopDoc();

    const docObj = typeof shopDoc.toObject === 'function' ? shopDoc.toObject() : { ...shopDoc };
    const allProducts: IShopProduct[] = (docObj.headerSection?.products || []).map(serializeShopProduct);
    const lang = parseShopLang(req.query?.lang || req.body?.lang);
    const availableDivisions = extractShopDivisions(allProducts);
    const availableCategories = extractShopCategories(allProducts);
    const filtersMeta = extractShopFilterOptions(allProducts, lang);

    const filterParams = extractShopFilterParams(req);
    const hasFilters = Boolean(
      filterParams.search.trim() ||
        parseMultiFilterTokens(filterParams.category).length > 0 ||
        parseMultiFilterTokens(filterParams.productType).length > 0 ||
        parseMultiFilterTokens(filterParams.dosageForm).length > 0 ||
        parseMultiFilterTokens(filterParams.manufacturer).length > 0 ||
        parseMultiFilterTokens(filterParams.division).length > 0
    );

    const filteredProducts = hasFilters
      ? filterShopProductsList(allProducts, filterParams)
      : allProducts;
    const { items: paginatedProducts, pagination } = paginateShopProducts(filteredProducts, req);

    res.status(200).json({
      success: true,
      availableDivisions,
      availableCategories,
      filters: filtersMeta,
      pagination,
      totalProducts: allProducts.length,
      filteredCount: filteredProducts.length,
      data: {
        ...docObj,
        availableDivisions,
        availableCategories,
        filters: filtersMeta,
        pagination,
        divisionTags: availableDivisions.map((d) => d.division),
        categoryTags: availableCategories.map((c) => c.category),
        headerSection: {
          ...docObj.headerSection,
          products: paginatedProducts,
          ...(hasFilters || pagination.isPaginated ? { allProducts } : {}),
        },
      },
    });
  } catch (error: any) {
    console.error('Error fetching CMS Shop:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch CMS Shop data',
      error: error.message,
    });
  }
};

// GET / POST /api/cms/shop/filter
export const filterCmsShop = async (req: Request, res: Response): Promise<void> => {
  try {
    const shopDoc = await loadAndMigrateShopDoc();

    const docObj = typeof shopDoc.toObject === 'function' ? shopDoc.toObject() : { ...shopDoc };
    const allProducts: IShopProduct[] = (docObj.headerSection?.products || []).map(serializeShopProduct);
    const lang = parseShopLang(req.query?.lang || req.body?.lang);
    const availableDivisions = extractShopDivisions(allProducts);
    const availableCategories = extractShopCategories(allProducts);
    const filtersMeta = extractShopFilterOptions(allProducts, lang);

    const filterParams = extractShopFilterParams(req);
    const filteredProducts = filterShopProductsList(allProducts, filterParams);
    const { items: paginatedProducts, pagination } = paginateShopProducts(filteredProducts, req);

    res.status(200).json({
      success: true,
      filter: {
        ...filterParams,
        totalMatches: filteredProducts.length,
        totalProducts: allProducts.length,
      },
      filters: filtersMeta,
      pagination,
      data: {
        products: paginatedProducts,
        filters: filtersMeta,
        pagination,
        availableDivisions,
        availableCategories,
        divisionTags: availableDivisions.map((d) => d.division),
        categoryTags: availableCategories.map((c) => c.category),
        count: paginatedProducts.length,
        total: filteredProducts.length,
        totalProducts: allProducts.length,
        headerSection: {
          title: docObj.headerSection?.title || defaultCmsShopData.headerSection.title,
          description: docObj.headerSection?.description || defaultCmsShopData.headerSection.description,
          products: paginatedProducts,
        },
      },
    });
  } catch (error: any) {
    console.error('Error filtering CMS Shop:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to filter shop products',
      error: error.message,
    });
  }
};

// GET /api/cms/shop/filters (Dynamic EN & AR filter options from admin catalog products)
export const getShopFilters = async (req: Request, res: Response): Promise<void> => {
  try {
    const shopDoc = await loadAndMigrateShopDoc();
    const docObj = typeof shopDoc.toObject === 'function' ? shopDoc.toObject() : { ...shopDoc };
    const allProducts: IShopProduct[] = (docObj.headerSection?.products || []).map(serializeShopProduct);
    const lang = parseShopLang(req.query?.lang || req.body?.lang);
    const filtersMeta = extractShopFilterOptions(allProducts, lang);

    res.status(200).json({
      success: true,
      lang,
      data: {
        ...filtersMeta,
        totalProducts: allProducts.length,
      },
    });
  } catch (error: any) {
    console.error('Error fetching Shop filters:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch Shop filters',
      error: error.message,
    });
  }
};

// GET /api/cms/shop/divisions
export const getShopDivisions = async (_req: Request, res: Response): Promise<void> => {
  try {
    const shopDoc = await loadAndMigrateShopDoc();
    const allProducts: IShopProduct[] = (shopDoc.headerSection?.products || []).map(serializeShopProduct);
    const divisions = extractShopDivisions(allProducts);
    const categories = extractShopCategories(allProducts);
    const filtersMeta = extractShopFilterOptions(allProducts);

    res.status(200).json({
      success: true,
      data: {
        divisions,
        divisionTags: divisions.map((d) => d.division),
        categories,
        categoryTags: categories.map((c) => c.category),
        filters: filtersMeta,
        totalProducts: allProducts.length,
      },
    });
  } catch (error: any) {
    console.error('Error fetching Shop divisions:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch Shop divisions',
      error: error.message,
    });
  }
};

// POST /api/cms/shop/products
export const createShopProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    let shopDoc = await CmsShop.findOne();
    if (!shopDoc) {
      shopDoc = new CmsShop(defaultCmsShopData);
    }

    const existing = shopDoc.headerSection?.products || [];
    const newProduct = normalizeProductForWrite(req.body || {}, existing.length);

    if (!newProduct.name.en.trim() && !newProduct.name.ar.trim()) {
      res.status(400).json({
        success: false,
        message: 'Product name is required',
      });
      return;
    }

    shopDoc.headerSection = {
      title: shopDoc.headerSection?.title || defaultCmsShopData.headerSection.title,
      description: shopDoc.headerSection?.description || defaultCmsShopData.headerSection.description,
      products: [...existing, newProduct],
    };
    shopDoc.markModified('headerSection');
    await shopDoc.save();

    res.status(201).json({
      success: true,
      message: 'Product added successfully',
      product: newProduct,
      data: shopDoc,
    });
  } catch (error: any) {
    console.error('Error creating Shop product:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create Shop product',
      error: error.message,
    });
  }
};

// PUT /api/cms/shop/products/:idOrSlug
export const updateShopProductById = async (req: Request, res: Response): Promise<void> => {
  try {
    const idOrSlug = String(req.params.idOrSlug || '').trim().toLowerCase();
    let shopDoc = await CmsShop.findOne();
    if (!shopDoc) {
      shopDoc = new CmsShop(defaultCmsShopData);
    }

    const existing = shopDoc.headerSection?.products || [];
    const idx = existing.findIndex(
      (p, i) =>
        String(p.id || '').toLowerCase() === idOrSlug ||
        String(p.slug || '').toLowerCase() === idOrSlug ||
        `prod-${i}` === idOrSlug
    );

    if (idx === -1) {
      res.status(404).json({ success: false, message: 'Product not found' });
      return;
    }

    const prevObj =
      typeof (existing[idx] as any).toObject === 'function'
        ? (existing[idx] as any).toObject()
        : existing[idx];
    const updatedProduct = normalizeProductForWrite(
      { ...prevObj, ...(req.body || {}), id: prevObj.id },
      idx
    );

    existing[idx] = updatedProduct;
    shopDoc.headerSection.products = existing;
    shopDoc.markModified('headerSection');
    await shopDoc.save();

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      product: updatedProduct,
      data: shopDoc,
    });
  } catch (error: any) {
    console.error('Error updating Shop product:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update Shop product',
      error: error.message,
    });
  }
};

// DELETE /api/cms/shop/products/:idOrSlug
export const deleteShopProductById = async (req: Request, res: Response): Promise<void> => {
  try {
    const idOrSlug = String(req.params.idOrSlug || '').trim().toLowerCase();
    const shopDoc = await CmsShop.findOne();
    if (!shopDoc) {
      res.status(404).json({ success: false, message: 'Shop document not found' });
      return;
    }

    const existing = shopDoc.headerSection?.products || [];
    const nextList = existing.filter(
      (p, i) =>
        String(p.id || '').toLowerCase() !== idOrSlug &&
        String(p.slug || '').toLowerCase() !== idOrSlug &&
        `prod-${i}` !== idOrSlug
    );

    shopDoc.headerSection.products = nextList;
    shopDoc.markModified('headerSection');
    await shopDoc.save();

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
      data: shopDoc,
    });
  } catch (error: any) {
    console.error('Error deleting Shop product:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete Shop product',
      error: error.message,
    });
  }
};

// GET /api/cms/shop/products/:idOrSlug
export const getShopProductBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const idOrSlug = String(req.params.idOrSlug || '').trim().toLowerCase();
    let shopDoc = await CmsShop.findOne();

    if (!shopDoc) {
      shopDoc = new CmsShop(defaultCmsShopData);
      await shopDoc.save();
    }

    const products = shopDoc.headerSection?.products || [];
    const product = products.find((p, idx) => {
      const slug = (p.slug || toProductSlug(p.name?.en || '') || p.id || `prod-${idx + 1}`).toLowerCase();
      return slug === idOrSlug || String(p.id || '').toLowerCase() === idOrSlug;
    });

    if (!product) {
      res.status(404).json({
        success: false,
        message: 'Product not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: serializeShopProduct(product),
    });
  } catch (error: any) {
    console.error('Error fetching Shop product:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch Shop product',
      error: error.message,
    });
  }
};

// PUT /api/cms/shop or POST /api/cms/shop
export const updateCmsShop = async (req: Request, res: Response): Promise<void> => {
  try {
    const updateData = req.body;

    let shopDoc = await CmsShop.findOne();

    const incomingHeader = updateData?.headerSection
      ? {
          ...updateData.headerSection,
          products: Array.isArray(updateData.headerSection.products)
            ? updateData.headerSection.products.map((p: Partial<IShopProduct>, idx: number) =>
                normalizeProductForWrite(p, idx)
              )
            : undefined,
        }
      : undefined;

    if (!shopDoc) {
      shopDoc = new CmsShop({
        ...defaultCmsShopData,
        ...updateData,
        ...(incomingHeader
          ? {
              headerSection: {
                ...defaultCmsShopData.headerSection,
                ...incomingHeader,
              },
            }
          : {}),
      });
    } else if (incomingHeader) {
      shopDoc.headerSection = {
        ...shopDoc.headerSection,
        ...incomingHeader,
        products: incomingHeader.products ?? shopDoc.headerSection.products,
      };
      shopDoc.markModified('headerSection');
    }

    await shopDoc.save();

    res.status(200).json({
      success: true,
      message: 'CMS Shop updated successfully',
      data: shopDoc,
    });
  } catch (error: any) {
    console.error('Error updating CMS Shop:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update CMS Shop data',
      error: error.message,
    });
  }
};

// Helper: match cell keys case-insensitively
const getCell = (row: Record<string, any>, ...keys: string[]): string => {
  const rowKeys = Object.keys(row);
  for (const targetKey of keys) {
    const targetNorm = targetKey.toLowerCase().replace(/[^a-z0-9]/g, '');
    for (const rk of rowKeys) {
      const rkNorm = rk.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (rkNorm === targetNorm && row[rk] !== undefined && row[rk] !== null) {
        return String(row[rk]).trim();
      }
    }
  }
  return '';
};

// Helper: ensure clean HTML content
const toCleanHtml = (text: string): string => {
  if (!text || !text.trim()) return '';
  const trimmed = text.trim();
  if (/<[a-z][\s\S]*>/i.test(trimmed)) {
    return trimmed;
  }
  const lines = trimmed.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const bulletLines: string[] = [];
  const paragraphs: string[] = [];
  for (const line of lines) {
    if (/^[-*•]\s*/.test(line)) {
      bulletLines.push(line.replace(/^[-*•]\s*/, ''));
    } else {
      if (bulletLines.length > 0) {
        paragraphs.push(`<ul>${bulletLines.map((b) => `<li>${b}</li>`).join('')}</ul>`);
        bulletLines.length = 0;
      }
      paragraphs.push(`<p>${line}</p>`);
    }
  }
  if (bulletLines.length > 0) {
    paragraphs.push(`<ul>${bulletLines.map((b) => `<li>${b}</li>`).join('')}</ul>`);
  }
  return paragraphs.join('');
};

// Parse Excel buffer into IShopProduct[]
export const parseShopExcelBuffer = (buffer: Buffer): Partial<IShopProduct>[] => {
  const wb = XLSX.read(buffer, { type: 'buffer' });
  if (!wb.SheetNames || wb.SheetNames.length === 0) {
    throw new Error('Excel workbook has no sheets');
  }
  const sheetName = wb.SheetNames.find((s) => /products/i.test(s)) || wb.SheetNames[0];
  const sheet = wb.Sheets[sheetName];
  if (!sheet) {
    throw new Error(`Sheet "${sheetName}" not found`);
  }
  const rows: Array<Record<string, any>> = XLSX.utils.sheet_to_json(sheet, { defval: '' });
  const products: Partial<IShopProduct>[] = [];

  rows.forEach((row, idx) => {
    const nameEn = getCell(
      row,
      'Product name (EN) *',
      'Product name (EN)',
      'Product Name (English) *',
      'Product Name',
      'name_en',
      'nameEn',
      'Name'
    );
    const nameAr = getCell(
      row,
      'Product name (AR)',
      'Product Name (Arabic) *',
      'Product Name (Arabic)',
      'name_ar',
      'nameAr',
      'اسم المنتج'
    );
    if (!nameEn && !nameAr) return;

    const brandEn = getCell(
      row,
      'Brand / Manufacturer *',
      'Brand / Manufacturer',
      'Brand / Category (English)',
      'Brand',
      'brand_en'
    );
    const brandAr = getCell(row, 'Brand / Category (Arabic)', 'brand_ar', 'العلامة التجارية');
    const customSlug = getCell(
      row,
      'SKU *',
      'SKU',
      'Product Slug (Optional)',
      'slug',
      'Product Slug'
    );
    const shortDescEn = getCell(
      row,
      'Short description (EN) * (max 160 characters)',
      'Short description (EN)',
      'Short Summary (English)',
      'short_description_en',
      'description_en',
      'Summary'
    );
    const shortDescAr = getCell(
      row,
      'Short description (AR)',
      'Short Summary (Arabic)',
      'short_description_ar',
      'الوصف'
    );
    const htmlEnRaw = getCell(
      row,
      'Full description (EN)',
      'Detailed Description HTML (English)',
      'product_description_html_en',
      'productDescription_en'
    );
    const htmlArRaw = getCell(
      row,
      'Detailed Description HTML (Arabic)',
      'product_description_html_ar',
      'productDescription_ar'
    );
    const primaryImg = getCell(row, 'Primary Image URL', 'primary_image_url', 'image');
    const imageNamesRaw = getCell(
      row,
      'Image file names (comma separated) *',
      'Image file names',
      'Additional Image URLs (Comma-separated)',
      'images'
    );
    const additionalImgs = (imageNamesRaw || '')
      .split(/[,|\n]/)
      .map((u) => u.trim())
      .filter(Boolean);
    const allImages = [
      ...(primaryImg ? [primaryImg] : []),
      ...additionalImgs.filter((u) => u !== primaryImg),
    ];

    const specsEnRaw = getCell(
      row,
      'Key specifications (EN) (one per line)',
      'Key Specifications (English) [Label: Value | Label: Value]',
      'specifications_en',
      'specs_en'
    );
    const specsArRaw = getCell(
      row,
      'Key Specifications (Arabic) [Label: Value | Label: Value]',
      'specifications_ar',
      'specs_ar'
    );
    const parseSpecs = (raw: string) =>
      (raw || '')
        .split(/\r?\n|\|/)
        .map((t) => {
          const c = t.indexOf(':');
          return c === -1
            ? { label: t.trim(), value: '' }
            : { label: t.slice(0, c).trim(), value: t.slice(c + 1).trim() };
        })
        .filter((s) => s.label || s.value);
    const enSpecs = parseSpecs(specsEnRaw);
    const arSpecs = parseSpecs(specsArRaw);
    const maxSpec = Math.max(enSpecs.length, arSpecs.length);
    const specifications: IShopProductSpecification[] = [];
    for (let i = 0; i < maxSpec; i++) {
      const e = enSpecs[i] || { label: '', value: '' };
      const a = arSpecs[i] || { label: e.label, value: e.value };
      if (!e.label && !e.value && !a.label && !a.value) continue;
      specifications.push({
        id: `spec-${Date.now()}-${i + 1}`,
        label: { en: e.label, ar: a.label || e.label },
        value: { en: e.value, ar: a.value || e.value },
      });
    }

    // Auxiliary specs
    const origin = getCell(row, 'Country of origin');
    if (origin && !specifications.some((s) => /country/i.test(s.label.en))) {
      specifications.push({
        id: `spec-${Date.now()}-origin`,
        label: { en: 'Country of Origin', ar: 'بلد المنشأ' },
        value: { en: origin, ar: origin },
      });
    }

    const warranty = getCell(row, 'Warranty / after-sales (EN)');
    if (warranty && !specifications.some((s) => /warranty/i.test(s.label.en))) {
      specifications.push({
        id: `spec-${Date.now()}-warranty`,
        label: { en: 'Warranty', ar: 'الضمان' },
        value: { en: warranty, ar: warranty },
      });
    }

    const badgesEnRaw = getCell(
      row,
      'Certifications (CE / FDA / ISO / other)',
      'Certification Badges (English) [Comma-separated]',
      'badges_en',
      'Badges'
    );
    const badgesArRaw = getCell(
      row,
      'Certification Badges (Arabic) [Comma-separated]',
      'badges_ar',
      'الشهادات'
    );
    const enBadges = (badgesEnRaw || '').split(/[,|\n]/).map((b) => b.trim()).filter(Boolean);
    const arBadges = (badgesArRaw || '').split(/[,|\n]/).map((b) => b.trim()).filter(Boolean);
    const maxBadges = Math.max(enBadges.length, arBadges.length);
    const badges: IShopProductBadge[] = [];
    for (let i = 0; i < maxBadges; i++) {
      const e = enBadges[i] || '';
      const a = arBadges[i] || e;
      if (!e && !a) continue;
      badges.push({ id: `badge-${Date.now()}-${i + 1}`, en: e, ar: a });
    }

    const btnTextEn = getCell(row, 'Button Text (English)', 'button_text_en') || 'Request a Quote';
    const btnTextAr = getCell(row, 'Button Text (Arabic)', 'button_text_ar') || 'طلب عرض أسعار';
    const btnUrl = getCell(row, 'Button Link URL', 'button_url') || '/contact';

    const categoryRaw = getCell(row, 'Category *', 'Category', 'Categories');
    const divisionRaw = getCell(row, 'Division', 'Shop section *', 'Shop section', 'Section');
    const rawPricingCol = getCell(row, 'Pricing type *', 'Pricing type', 'pricingType');
    const rawProductTypeCol = getCell(row, 'Product type *', 'Product type', 'productType');
    const pricingTypeRaw =
      rawPricingCol ||
      (isLegacyPricingTypeValue(rawProductTypeCol) ? rawProductTypeCol : '') ||
      'Quote Only';
    const productTypeRaw =
      rawProductTypeCol && !isLegacyPricingTypeValue(rawProductTypeCol) ? rawProductTypeCol : '';
    const priceRaw = getCell(row, 'Price (USD) — Fixed Price only', 'Price (USD)', 'priceUsd');
    const verificationRaw = getCell(row, 'Verification required? *', 'Verification required');
    const mohRegRaw = getCell(row, 'MOH registration no. (pharma only)', 'MOH registration no');
    const genericNameRaw = getCell(row, 'Generic name (pharma only)', 'Generic name');
    const dosageRaw = getCell(row, 'Dosage form / strength (pharma only)', 'Dosage form / strength', 'Dosage form');

    products.push({
      id: `prod-${Date.now()}-${idx + 1}`,
      slug: customSlug
        ? toProductSlug(customSlug)
        : nameEn
        ? toProductSlug(nameEn)
        : `prod-${Date.now()}-${idx + 1}`,
      image: allImages[0] || '',
      images: allImages,
      brand: { en: brandEn, ar: brandAr || brandEn },
      manufacturer: brandEn,
      name: { en: nameEn || nameAr, ar: nameAr || nameEn },
      description: { en: shortDescEn, ar: shortDescAr || shortDescEn },
      productDescription: {
        en: toCleanHtml(htmlEnRaw || shortDescEn),
        ar: toCleanHtml(htmlArRaw || shortDescAr || htmlEnRaw || shortDescEn),
      },
      specifications,
      badges,
      categories: parseStringList(categoryRaw),
      category: parseStringList(categoryRaw)[0] || '',
      countryOfOrigin: origin,
      certifications: enBadges,
      productType: productTypeRaw,
      pricingType: pricingTypeRaw,
      priceUsd: priceRaw,
      verificationRequired: parseBooleanFlag(verificationRaw),
      mohRegistrationNo: mohRegRaw,
      genericName: genericNameRaw,
      dosageForm: isMeaningfulPharmaValue(dosageRaw) ? dosageRaw : '',
      dosageFormStrength: dosageRaw,
      warranty,
      division: divisionRaw,
      buttonText: { en: btnTextEn, ar: btnTextAr },
      buttonUrl: btnUrl,
    });
  });

  return products;
};

// GET /api/cms/shop/excel-template
export const downloadShopProductsTemplate = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const withSample = req.query.sample !== 'false';

    const sampleRows = [
      {
        'SKU *': 'MED-MON-001',
        'Shop section *': 'Medical Equipment',
        'Category *': 'Patient Monitoring',
        'Product name (EN) *': 'Philips IntelliVue MX550 Patient Monitor',
        'Product name (AR)': 'شاشة مراقبة المريض فيليبس إنتيليفيو MX550',
        'Brand / Manufacturer *': 'Philips Healthcare',
        'Country of origin': 'Germany',
        'Short description (EN) * (max 160 characters)':
          'Advanced bedside vital signs monitoring solution for high-acuity care units and emergency rooms.',
        'Short description (AR)':
          'جهاز مراقبة متقدم للعلامات الحيوية بجانب السرير لوحدات العناية المركزة والطوارئ.',
        'Full description (EN)':
          'The IntelliVue MX550 provides advanced monitoring capabilities with a user-friendly interface, helping healthcare professionals make faster, more informed decisions. It is suitable for adult, pediatric, and neonatal patients.\n\n- 15.6" high-resolution display\n- Multiple parameter monitoring (ECG, SpO2, NIBP, RESP, TEMP)\n- Advanced alarm management\n- Network connectivity (HL7, DICOM)\n- Ergonomic and compact design',
        'Key specifications (EN) (one per line)':
          'Display: 15.6" TFT LCD\nParameters: ECG, SpO2, NIBP, RESP, TEMP\nPower Supply: AC 100~240V, 50/60Hz\nDimensions: 380 x 280 x 180 mm\nWeight: 6.5 kg',
        'Certifications (CE / FDA / ISO / other)': 'CE Certified, FDA Registered, ISO 13485',
        'Product type': 'Medical device',
        'Pricing type *': 'Quote Only',
        'Price (USD) — Fixed Price only': '',
        'Verification required? *': 'Yes',
        'MOH registration no. (pharma only)': 'MOH-MED-2024-8842',
        'Generic name (pharma only)': 'Multi-Parameter Patient Monitor',
        'Dosage form / strength (pharma only)': 'N/A',
        'Warranty / after-sales (EN)': '2 Years Manufacturer Warranty & 24/7 Technical Support',
        'Image file names (comma separated) *':
          'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80, https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
        'Datasheet file name': 'philips-mx550-datasheet.pdf',
        'Notes': 'Requires hospital installation and calibration.',
      },
      {
        'SKU *': 'MED-ULT-002',
        'Shop section *': 'Medical Equipment',
        'Category *': 'Ultrasound & Diagnostics',
        'Product name (EN) *': 'Digital Ultrasound Diagnostic System',
        'Product name (AR)': 'نظام الموجات فوق الصوتية الرقمي التشخيصي',
        'Brand / Manufacturer *': 'SonoCare Medical',
        'Country of origin': 'Japan',
        'Short description (EN) * (max 160 characters)':
          'A versatile digital ultrasound imaging system for clinical diagnostics and bedside examinations.',
        'Short description (AR)':
          'نظام تصوير رقمي متعدد الاستخدامات بالموجات فوق الصوتية للتشخيص السريري وفحوصات المرضى.',
        'Full description (EN)':
          'Engineered for high-clarity diagnostic imaging across cardiology, radiology, and point-of-care environments.\n\n- 21.5" Full HD LED articulated monitor\n- 4 active transducer probe ports\n- Color Doppler, PW, and CW imaging modes',
        'Key specifications (EN) (one per line)':
          'Display: 21.5" Full HD LED\nImaging Modes: B, M, Color Doppler, PW, CW\nProbe Ports: 4 Active Ports\nPower Supply: AC 100~240V, 50/60Hz\nWeight: 75 kg',
        'Certifications (CE / FDA / ISO / other)': 'CE Certified, ISO 9001, ISO 13485',
        'Product type': 'Medical device',
        'Pricing type *': 'Quote Only',
        'Price (USD) — Fixed Price only': '',
        'Verification required? *': 'Yes',
        'MOH registration no. (pharma only)': 'MOH-MED-2023-1120',
        'Generic name (pharma only)': 'Color Doppler Ultrasound System',
        'Dosage form / strength (pharma only)': 'N/A',
        'Warranty / after-sales (EN)': '3 Years On-site Warranty & Calibration Included',
        'Image file names (comma separated) *':
          'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
        'Datasheet file name': 'sonocare-specs.pdf',
        'Notes': 'Standard probe package included.',
      },
    ];

    const blankRow = {
      'SKU *': '',
      'Shop section *': '',
      'Category *': '',
      'Product name (EN) *': '',
      'Product name (AR)': '',
      'Brand / Manufacturer *': '',
      'Country of origin': '',
      'Short description (EN) * (max 160 characters)': '',
      'Short description (AR)': '',
      'Full description (EN)': '',
      'Key specifications (EN) (one per line)': '',
      'Certifications (CE / FDA / ISO / other)': '',
      'Product type': '',
      'Pricing type *': 'Quote Only',
      'Price (USD) — Fixed Price only': '',
      'Verification required? *': 'Yes',
      'MOH registration no. (pharma only)': '',
      'Generic name (pharma only)': '',
      'Dosage form / strength (pharma only)': '',
      'Warranty / after-sales (EN)': '',
      'Image file names (comma separated) *': '',
      'Datasheet file name': '',
      'Notes': '',
    };

    const templateRows = withSample ? sampleRows : [blankRow];

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(templateRows);
    ws['!cols'] = [
      { wch: 18 }, // A: SKU *
      { wch: 22 }, // B: Shop section *
      { wch: 22 }, // C: Category *
      { wch: 38 }, // D: Product name (EN) *
      { wch: 32 }, // E: Product name (AR)
      { wch: 26 }, // F: Brand / Manufacturer *
      { wch: 20 }, // G: Country of origin
      { wch: 45 }, // H: Short description (EN) * (max 160 characters)
      { wch: 35 }, // I: Short description (AR)
      { wch: 55 }, // J: Full description (EN)
      { wch: 55 }, // K: Key specifications (EN) (one per line)
      { wch: 38 }, // L: Certifications (CE / FDA / ISO / other)
      { wch: 22 }, // M: Product type
      { wch: 20 }, // N: Pricing type *
      { wch: 32 }, // O: Price (USD) — Fixed Price only
      { wch: 24 }, // P: Verification required? *
      { wch: 35 }, // Q: MOH registration no. (pharma only)
      { wch: 30 }, // R: Generic name (pharma only)
      { wch: 35 }, // S: Dosage form / strength (pharma only)
      { wch: 35 }, // T: Warranty / after-sales (EN)
      { wch: 45 }, // U: Image file names (comma separated) *
      { wch: 25 }, // V: Datasheet file name
      { wch: 30 }, // W: Notes
    ];

    XLSX.utils.book_append_sheet(wb, ws, 'Products Template');

    const instructions = [
      {
        Column: 'A',
        Field: 'SKU *',
        Required: 'YES',
        Description: 'Unique product SKU or code (used to generate URL slug).',
        Example: 'MED-MON-001',
      },
      {
        Column: 'B',
        Field: 'Shop section *',
        Required: 'YES',
        Description: 'Shop section division (e.g. Medical Equipment, Lab Supplies).',
        Example: 'Medical Equipment',
      },
      {
        Column: 'C',
        Field: 'Category *',
        Required: 'YES',
        Description: 'Product category taxonomy.',
        Example: 'Patient Monitoring',
      },
      {
        Column: 'D',
        Field: 'Product name (EN) *',
        Required: 'YES',
        Description: 'Official English commercial name of the product.',
        Example: 'Philips IntelliVue MX550 Patient Monitor',
      },
      {
        Column: 'E',
        Field: 'Product name (AR)',
        Required: 'Recommended',
        Description: 'Arabic name of the product (defaults to English if empty).',
        Example: 'شاشة مراقبة المريض فيليبس إنتيليفيو MX550',
      },
      {
        Column: 'F',
        Field: 'Brand / Manufacturer *',
        Required: 'YES',
        Description: 'Manufacturer or brand name.',
        Example: 'Philips Healthcare',
      },
      {
        Column: 'G',
        Field: 'Country of origin',
        Required: 'Optional',
        Description: 'Country where the equipment is manufactured.',
        Example: 'Germany / Japan',
      },
      {
        Column: 'H',
        Field: 'Short description (EN) * (max 160 characters)',
        Required: 'YES',
        Description: 'Short 1-2 sentence overview for catalog cards (max 160 chars).',
        Example: 'Advanced vital signs monitoring for high-acuity care units.',
      },
      {
        Column: 'I',
        Field: 'Short description (AR)',
        Required: 'Optional',
        Description: 'Short Arabic overview description.',
        Example: 'جهاز مراقبة متقدم للعلامات الحيوية بجانب السرير.',
      },
      {
        Column: 'J',
        Field: 'Full description (EN)',
        Required: 'Recommended',
        Description: 'Full detailed product description (paragraphs or bullet points).',
        Example: 'Provides advanced clinical monitoring capabilities...\n- High-resolution display',
      },
      {
        Column: 'K',
        Field: 'Key specifications (EN) (one per line)',
        Required: 'Recommended',
        Description: 'One specification per line in "Label: Value" format.',
        Example: 'Display: 15.6" LCD\nPower: AC 100~240V\nWeight: 6.5 kg',
      },
      {
        Column: 'L',
        Field: 'Certifications (CE / FDA / ISO / other)',
        Required: 'Optional',
        Description: 'Certifications and regulatory badges separated by commas.',
        Example: 'CE Certified, FDA Registered, ISO 13485',
      },
      {
        Column: 'M',
        Field: 'Product type',
        Required: 'Recommended',
        Description: 'Catalog item type (e.g. Medicine, Medical device, Supplies).',
        Example: 'Medical device',
      },
      {
        Column: 'N',
        Field: 'Pricing type *',
        Required: 'YES',
        Description: 'Pricing mode: "Quote Only" or "Fixed Price".',
        Example: 'Quote Only',
      },
      {
        Column: 'O',
        Field: 'Price (USD) — Fixed Price only',
        Required: 'Optional',
        Description: 'Price in USD (only if Pricing Type is Fixed Price).',
        Example: '4500.00',
      },
      {
        Column: 'P',
        Field: 'Verification required? *',
        Required: 'YES',
        Description: 'Whether administrative verification is required (Yes / No).',
        Example: 'Yes',
      },
      {
        Column: 'Q',
        Field: 'MOH registration no. (pharma only)',
        Required: 'Optional',
        Description: 'Ministry of Health registration number (for pharma products).',
        Example: 'MOH-MED-2024-8842',
      },
      {
        Column: 'R',
        Field: 'Generic name (pharma only)',
        Required: 'Optional',
        Description: 'International generic scientific/device name.',
        Example: 'Multi-Parameter Patient Monitor',
      },
      {
        Column: 'S',
        Field: 'Dosage form / strength (pharma only)',
        Required: 'Optional',
        Description: 'Dosage form or strength (pharma products only).',
        Example: '500mg Capsule',
      },
      {
        Column: 'T',
        Field: 'Warranty / after-sales (EN)',
        Required: 'Optional',
        Description: 'Warranty period and after-sales service terms.',
        Example: '2 Years Manufacturer Warranty',
      },
      {
        Column: 'U',
        Field: 'Image file names (comma separated) *',
        Required: 'YES',
        Description:
          'Image URLs or comma-separated image file names. After import, you can upload actual image files directly using the Edit button on each product!',
        Example: 'https://images.unsplash.com/... OR product-main.jpg, product-side.jpg',
      },
      {
        Column: 'V',
        Field: 'Datasheet file name',
        Required: 'Optional',
        Description: 'Technical PDF datasheet file name or URL.',
        Example: 'product-datasheet.pdf',
      },
      {
        Column: 'W',
        Field: 'Notes',
        Required: 'Optional',
        Description: 'Internal notes or special hospital delivery instructions.',
        Example: 'Requires technical installation.',
      },
    ];

    const wsInstructions = XLSX.utils.json_to_sheet(instructions);
    wsInstructions['!cols'] = [{ wch: 8 }, { wch: 35 }, { wch: 14 }, { wch: 55 }, { wch: 45 }];
    XLSX.utils.book_append_sheet(wb, wsInstructions, 'Instructions & Field Guide');

    const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
    const filename = withSample
      ? 'Shop_Products_Bulk_Import_Sample_Template.xlsx'
      : 'Shop_Products_Bulk_Import_Blank_Template.xlsx';

    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    );
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.status(200).send(buffer);
  } catch (error: any) {
    console.error('Error generating Excel template:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to generate Excel template',
      error: error.message,
    });
  }
};

// POST /api/cms/shop/bulk-import
export const bulkImportShopProducts = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const mode = String(req.body.mode || 'append').toLowerCase() === 'replace' ? 'replace' : 'append';
    let incomingProducts: Partial<IShopProduct>[] = [];

    if (req.file && req.file.buffer) {
      incomingProducts = parseShopExcelBuffer(req.file.buffer);
    } else if (Array.isArray(req.body.products)) {
      incomingProducts = req.body.products;
    } else if (req.body.products && typeof req.body.products === 'string') {
      try {
        incomingProducts = JSON.parse(req.body.products);
      } catch {
        res.status(400).json({
          success: false,
          message: 'Invalid products JSON payload provided',
        });
        return;
      }
    }

    if (!Array.isArray(incomingProducts) || incomingProducts.length === 0) {
      res.status(400).json({
        success: false,
        message: 'No valid products found in the upload to import.',
      });
      return;
    }

    let shopDoc = await CmsShop.findOne();
    if (!shopDoc) {
      shopDoc = new CmsShop(defaultCmsShopData);
      await shopDoc.save();
    }

    const existingProducts = shopDoc.headerSection?.products || [];
    const baseIndex = mode === 'replace' ? 0 : existingProducts.length;

    const normalizedNewProducts: IShopProduct[] = incomingProducts
      .filter((p) => (p.name?.en && p.name.en.trim()) || (p.name?.ar && p.name.ar.trim()))
      .map((p, idx) => normalizeProductForWrite(p, baseIndex + idx));

    if (normalizedNewProducts.length === 0) {
      res.status(400).json({
        success: false,
        message: 'All submitted rows were missing required product names.',
      });
      return;
    }

    const finalProducts =
      mode === 'replace'
        ? normalizedNewProducts
        : [...existingProducts, ...normalizedNewProducts];

    shopDoc.headerSection = {
      ...shopDoc.headerSection,
      title: shopDoc.headerSection?.title || defaultCmsShopData.headerSection.title,
      description: shopDoc.headerSection?.description || defaultCmsShopData.headerSection.description,
      products: finalProducts,
    };

    shopDoc.markModified('headerSection');
    await shopDoc.save();

    res.status(200).json({
      success: true,
      message: `Successfully ${mode === 'replace' ? 'replaced catalog with' : 'imported'} ${
        normalizedNewProducts.length
      } products into the database.`,
      count: normalizedNewProducts.length,
      mode,
      data: shopDoc,
    });
  } catch (error: any) {
    console.error('Error during bulk Excel import:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to bulk import products from Excel',
      error: error.message,
    });
  }
};
