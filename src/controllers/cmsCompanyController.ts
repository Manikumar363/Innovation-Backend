import { Request, Response } from 'express';
import CmsCompany from '../models/CmsCompany';

export const defaultCmsCompanyData = {
  headerSection: {
    title: {
      en: 'Company Profile',
      ar: 'ملف الشركة',
    },
    description: {
      en: 'Learn more about Mobtaker Group, our vision, and our commitment to innovation and sustainable growth.',
      ar: 'تعرف أكثر على مجموعة مبتكر، ورؤيتنا، والتزامنا بالابتكار والنمو المستدام.',
    },
  },

  groupStructureSection: {
    title: {
      en: 'Group Structure',
      ar: 'هيكل المجموعة',
    },
    entities: [
      {
        id: 'entity-1',
        entity: {
          en: 'Projects Innovator Company',
          ar: 'شركة مبتكر المشاريع',
        },
        location: {
          en: 'Baghdad, Iraq',
          ar: 'بغداد، العراق',
        },
        role: {
          en: 'Parent company and main contracting, management, trading and investment arm',
          ar: 'الشركة الأم والذراع الرئيسي للمقاولات والإدارة والتجارة والاستثمار',
        },
      },
      {
        id: 'entity-2',
        entity: {
          en: 'Medics Innovator Scientific Pharmaceutical Office',
          ar: 'المكتب العلمي الدوائي لميديكس إنوفيتور',
        },
        location: {
          en: 'Baghdad, Iraq',
          ar: 'بغداد، العراق',
        },
        role: {
          en: 'Licensed scientific office for pharmaceutical and medical supplies, licensed by the Iraqi Pharmacists Syndicate, authorised and registered with MOH and KIMADIA',
          ar: 'مكتب علمي مرخص للمستلزمات الصيدلانية والطبية، مرخص من نقابة الصيادلة العراقيين ومعتمد ومسجل لدى وزارة الصحة وكيماديا',
        },
      },
      {
        id: 'entity-3',
        entity: {
          en: 'Attractive Medical Surgical Articles & Import & Export L.L.C S.O.C',
          ar: 'شركة أتراكتيف للمستلزمات الطبية والجراحية والاستيراد والتصدير ذ.م.م',
        },
        location: {
          en: 'Dubai, UAE (Business Bay)',
          ar: 'دبي، الإمارات العربية المتحدة (الخليج التجاري)',
        },
        role: {
          en: 'International sourcing, import and export of medical and surgical products, and international partnerships',
          ar: 'التوريد الدولي واستيراد وتصدير المنتجات الطبية والجراحية والشراكات الدولية',
        },
      },
    ],
  },

  capabilitiesSection: {
    title: {
      en: 'Our Capabilities',
      ar: 'قدراتنا وإمكانياتنا',
    },
    points: [
      {
        id: 'cap-1',
        en: 'In-house engineering and trades. Multidisciplinary engineering staff and our own skilled workforce.',
        ar: 'هندسة وأعمال فنية داخلية. كادر هندسي متعدد التخصصات وقوة عاملة ماهرة خاصة بنا.',
      },
      {
        id: 'cap-2',
        en: 'Own equipment. Two mobile concrete batching plants and our own machinery.',
        ar: 'معدات خاصة. محطتان متنقلتان لخلط الخرسانة وآليات ومعدات خاصة بنا.',
      },
      {
        id: 'cap-3',
        en: 'Supply chain. Contracts with seven aluminium and tempered-glass factories, and with concrete and soil testing offices.',
        ar: 'سلسلة توريد متكاملة. عقود مع سبعة مصانع للألمنيوم والزجاج المقوى ومختبرات فحص التربة والخرسانة.',
      },
      {
        id: 'cap-4',
        en: 'Global supplier network. 149 suppliers of certified medical equipment from Europe, America, Japan, Korea, China and India (FDA, CE, ISO), offered CIF Baghdad with installation, training, maintenance and warranty.',
        ar: 'شبكة موردين عالمية. 149 مورداً للمعدات الطبية المعتمدة من أوروبا وأمريكا واليابان وكوريا والصين والهند (FDA, CE, ISO) بنظام CIF بغداد مع التركيب والتدريب والصيانة والضمان.',
      },
      {
        id: 'cap-5',
        en: 'Pharmaceutical manufacturing. GMP-compliant production capability, including a liquid production line.',
        ar: 'التصنيع الدوائي. قدرات إنتاجية متوافقة مع معايير GMP تشمل خط إنتاج السوائل الدوائية.',
      },
      {
        id: 'cap-6',
        en: 'Experienced advisers. Consultants with more than 45 years of experience across different activities.',
        ar: 'مستشارون ذوو خبرة. استشاريون يمتلكون أكثر من 45 عاماً من الخبرة عبر مختلف الأنشطة.',
      },
      {
        id: 'cap-7',
        en: 'Strong partners. Global and local partners with an excellent reputation, capabilities and experience.',
        ar: 'شركاء أقوياء. شركاء عالميون ومحليون يتمتعون بسمعة ممتازة وقدرات وخبرات عالية.',
      },
    ],
  },

  achievementsSection: {
    title: {
      en: 'Selected Achievements',
      ar: 'أبرز الإنجازات',
    },
    points: [
      {
        id: 'ach-1',
        en: 'Residential towers in Baghdad (14 floors, 400 apartments per tower, smart building systems)',
        ar: 'أبراج سكنية في بغداد (14 طابقاً، 400 شقة لكل برج، أنظمة المباني الذكية)',
      },
    ],
  },

  accreditationsSection: {
    title: {
      en: 'Accreditations and Registrations',
      ar: 'الاعتمادات والتسجيلات',
    },
    points: [
      {
        id: 'acc-1',
        en: 'Ministry of Commerce, Iraq — "Excellent" classification',
        ar: 'وزارة التجارة، العراق — تصنيف الدرجة الممتازة',
      },
      {
        id: 'acc-2',
        en: 'Ministry of Health and KIMADIA — authorised and registered scientific office (Medics Innovator); licensed by the Iraqi Pharmacists Syndicate',
        ar: 'وزارة الصحة وكيماديا — مكتب علمي معتمد ومسجل (ميديكس إنوفيتور)؛ مرخص من نقابة الصيادلة العراقيين',
      },
      {
        id: 'acc-3',
        en: 'ISO 9001:2015 Quality Management certification (Projects Innovator Company Ltd. and Medics Innovator), and GDP and GSDP certifications (Medics Innovator), issued by Global Quality Certification Ltd. (GQC), valid until 6 December 2028',
        ar: 'شهادة إدارة الجودة ISO 9001:2015 (شركة مبتكر المشاريع وميديكس إنوفيتور)، وشهادتا GDP و GSDP (ميديكس إنوفيتور)، صادرة عن Global Quality Certification Ltd. (GQC) وسارية حتى 6 ديسمبر 2028',
      },
      {
        id: 'acc-4',
        en: 'Dubai DED commercial licence — Attractive (licence number to be shown only if the owner approves)',
        ar: 'الرخصة التجارية لدائرة التنمية الاقتصادية في دبي — أتراكتيف',
      },
      {
        id: 'acc-5',
        en: 'Oracle certified technology partner in Iraq',
        ar: 'شريك تقني معتمد من Oracle في العراق',
      },
    ],
  },

  downloadBox: {
    title: {
      en: 'Download Our Company Profile',
      ar: 'تحميل ملف الشركة التعريفي',
    },
    description: {
      en: 'Explore our company overview, group structure, capabilities, achievements, and accreditations in our company profile document.',
      ar: 'استكشف نظرة عامة على شركتنا وهيكل المجموعة والقدرات والإنجازات والاعتمادات في وثيقة ملف الشركة.',
    },
    buttonText: {
      en: 'Download Company Profile (PDF)',
      ar: 'تحميل ملف الشركة (PDF)',
    },
    pdfUrl: '',
    pdfName: 'Mobtaker-Group-Profile.pdf',
  },
};

// GET /api/cms/company
export const getCmsCompany = async (_req: Request, res: Response): Promise<void> => {
  try {
    let data: any = await CmsCompany.findOne().lean();

    if (!data) {
      const created = await CmsCompany.create(defaultCmsCompanyData);
      data = created.toObject();
    } else {
      let modified = false;
      const merged: any = { ...defaultCmsCompanyData, ...data };
      const unsetFields: Record<string, 1> = {};

      if (!data.headerSection || !data.headerSection.title?.en) {
        merged.headerSection = defaultCmsCompanyData.headerSection;
        modified = true;
      }
      if (!data.groupStructureSection || !Array.isArray(data.groupStructureSection.entities) || data.groupStructureSection.entities.length === 0) {
        merged.groupStructureSection = defaultCmsCompanyData.groupStructureSection;
        modified = true;
      }
      if (!data.capabilitiesSection || !Array.isArray(data.capabilitiesSection.points) || data.capabilitiesSection.points.length === 0) {
        merged.capabilitiesSection = defaultCmsCompanyData.capabilitiesSection;
        modified = true;
      }
      if (!data.achievementsSection || !Array.isArray(data.achievementsSection.points) || data.achievementsSection.points.length === 0) {
        merged.achievementsSection = defaultCmsCompanyData.achievementsSection;
        modified = true;
      }
      if (!data.accreditationsSection || !Array.isArray(data.accreditationsSection.points) || data.accreditationsSection.points.length === 0) {
        merged.accreditationsSection = defaultCmsCompanyData.accreditationsSection;
        modified = true;
      }
      if (!data.downloadBox || !data.downloadBox.title?.en) {
        const legacyBox = (data as any).whatGuidesUsSection?.downloadBox;
        merged.downloadBox = legacyBox
          ? { ...defaultCmsCompanyData.downloadBox, ...legacyBox }
          : defaultCmsCompanyData.downloadBox;
        modified = true;
      }

      for (const removedKey of ['whoWeAreSection', 'whatGuidesUsSection'] as const) {
        if ((data as any)[removedKey] !== undefined) {
          delete merged[removedKey];
          unsetFields[removedKey] = 1;
          modified = true;
        }
      }

      if (modified) {
        const query: any = { $set: merged };
        if (Object.keys(unsetFields).length > 0) {
          query.$unset = unsetFields;
        }
        await CmsCompany.updateOne({ _id: data._id }, query);
        data = merged;
      }
    }

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error: any) {
    console.error('Error fetching CMS Company Profile:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch CMS Company Profile data',
      error: error.message,
    });
  }
};

// PUT /api/cms/company or POST /api/cms/company
export const updateCmsCompany = async (req: Request, res: Response): Promise<void> => {
  try {
    const payload = { ...(req.body || {}) };
    delete payload._id;
    delete payload.__v;
    delete payload.createdAt;
    delete payload.updatedAt;
    delete payload.whoWeAreSection;
    delete payload.whatGuidesUsSection;

    const updated = await CmsCompany.findOneAndUpdate(
      {},
      {
        $set: payload,
        $unset: {
          whoWeAreSection: 1,
          whatGuidesUsSection: 1,
        },
      },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'CMS Company Profile updated successfully',
      data: updated,
    });
  } catch (error: any) {
    console.error('Error updating CMS Company Profile:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update CMS Company Profile data',
      error: error.message,
    });
  }
};

