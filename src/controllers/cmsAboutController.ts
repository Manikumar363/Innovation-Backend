import { Request, Response, NextFunction } from 'express';
import { CmsAbout } from '../models/CmsAbout';

export const defaultCmsAboutData = {
  headerSection: {
    title: {
      en: 'About Us',
      ar: 'من نحن',
    },
    description: {
      en: 'Discover our heritage, explore our journey of evolution, and learn about the vision, values, and leadership that drive our commitment to innovation and excellence.',
      ar: 'اكتشف تراثنا، واستكشف مسيرة تطورنا، وتعرف على الرؤية والقيم والقيادة التي تقود التزامنا بالابتكار والتميز.',
    },
  },
  heritageSection: {
    tagline: {
      en: 'OUR HERITAGE',
      ar: 'تراثنا وعراقتنا',
    },
    title: {
      en: 'Built on Trust. Driven by Ambition.',
      ar: 'مبني على الثقة. مدفوع بالطموح.',
    },
    description: {
      en: 'Mobtaker Group brings together specialized businesses under a shared commitment to excellence, trusted partnerships, and sustainable growth.',
      ar: 'تجمع مجموعة مبتكر بين الشركات المتخصصة تحت التزام مشترك بالتميز والشراكات الموثوقة والنمو المستدام.',
    },
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80',
    badgeYear: '2017',
    badgeText: {
      en: 'Established',
      ar: 'سنة التأسيس',
    },
  },
  visionSection: {
    title: {
      en: 'Our Vision',
      ar: 'رؤيتنا',
    },
    points: [
      {
        id: 'vision-pt-1',
        en: 'To be the most trusted diversified group in Iraq and the region, known for quality, integrity and lasting partnerships.',
        ar: 'أن نكون المجموعة المتنوعة الأكثر ثقة في العراق والمنطقة، المعروفة بالجودة والنزاهة والشراكات الدائمة.',
      },
    ],
  },
  missionSection: {
    title: {
      en: 'Our Mission',
      ar: 'رسالتنا',
    },
    points: [
      {
        id: 'mission-pt-1',
        en: 'To deliver reliable products, professional management and complete project solutions that improve healthcare and strengthen businesses, while creating long-term value for our clients, partners and community.',
        ar: 'تقديم منتجات موثوقة وإدارة احترافية وحلول مشاريع متكاملة تسهم في تحسين الرعاية الصحية وتعزيز الأعمال، مع خلق قيمة طويلة الأمد لعملائنا وشركائنا ومجتمعنا.',
      },
    ],
  },
  valuesSection: {
    title: {
      en: 'Our Values',
      ar: 'قيمنا',
    },
    items: [
      {
        id: 'val-item-1',
        value: { en: 'Integrity', ar: 'النزاهة' },
        description: {
          en: 'We act honestly and transparently in every contract and relationship.',
          ar: 'نتصرف بصدق وشفافية في كل عقد وعلاقة.',
        },
      },
      {
        id: 'val-item-2',
        value: { en: 'Quality', ar: 'الجودة' },
        description: {
          en: 'We work only with certified products and proven standards.',
          ar: 'نعمل فقط بمنتجات معتمدة ومعايير مثبتة.',
        },
      },
      {
        id: 'val-item-3',
        value: { en: 'Partnership', ar: 'الشراكة' },
        description: {
          en: 'We treat our clients and partners as long-term allies.',
          ar: 'نتعامل مع عملائنا وشركائنا كحلفاء على المدى الطويل.',
        },
      },
      {
        id: 'val-item-4',
        value: { en: 'Commitment', ar: 'الالتزام' },
        description: {
          en: 'We deliver on time and keep our promises.',
          ar: 'نلتزم بالمواعيد المحددة ونفي بوعودنا.',
        },
      },
      {
        id: 'val-item-5',
        value: { en: 'Innovation', ar: 'الابتكار' },
        description: {
          en: "We look for better, smarter ways to solve our clients' problems.",
          ar: 'نبحث عن طرق أفضل وأكثر ذكاءً لحل مشكلات عملائنا.',
        },
      },
      {
        id: 'val-item-6',
        value: { en: 'Responsibility', ar: 'المسؤولية' },
        description: {
          en: 'We care about patients, communities and the environment.',
          ar: 'نهتم بالمرضى والمجتمعات والبيئة.',
        },
      },
    ],
  },
  journeySection: {
    tagline: {
      en: 'OUR JOURNEY',
      ar: 'مسيرتنا',
    },
    title: {
      en: 'Evolving Through Opportunity',
      ar: 'التطور من خلال الفرص',
    },
    description: {
      en: 'Our journey reflects a commitment to adapting, expanding, and creating lasting value across industries.',
      ar: 'تعكس مسيرتنا التزاماً بالتكيف والتوسع وخلق قيمة دائمة عبر مختلف القطاعات.',
    },
    items: [
      {
        id: 'journey-1',
        number: '01',
        title: {
          en: 'Building a Strong Foundation',
          ar: 'بناء أساس قوي',
        },
        description: {
          en: 'Establishing trusted relationships and developing a foundation for sustainable business growth.',
          ar: 'بناء علاقات موثوقة وتطوير أساس لنمو الأعمال المستدام.',
        },
      },
      {
        id: 'journey-2',
        number: '02',
        title: {
          en: 'Expanding Our Horizons',
          ar: 'توسيع آفاقنا',
        },
        description: {
          en: 'Growing across specialized sectors and exploring opportunities through strategic partnerships.',
          ar: 'النمو عبر القطاعات المتخصصة واستكشاف الفرص من خلال الشراكات الاستراتيجية.',
        },
      },
    ],
  },
  // Leadership Section
  leadershipSection: {
    tagline: {
      en: 'OUR LEADERSHIP',
      ar: 'قيادتنا',
    },
    leaders: [
      {
        id: 'leader-1',
        name: {
          en: 'Dr. Ahmed Dhahir',
          ar: 'د. أحمد ظاهر',
        },
        role: {
          en: 'Founder & CEO',
          ar: 'المؤسس والرئيس التنفيذي',
        },
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        points: [
          {
            id: 'lead-pt-1',
            en: 'Businessman and expert',
            ar: 'رجل أعمال وخبير',
          },
          {
            id: 'lead-pt-2',
            en: 'Bachelor of Science in Mathematics, University of Baghdad, graduating among the top students in 2006',
            ar: 'بكالوريوس علوم في الرياضيات، جامعة بغداد، متخرج ضمن الطلبة الأوائل عام 2006',
          },
          {
            id: 'lead-pt-3',
            en: 'Professional Doctorate in Insurance and Medical and Professional Malpractice',
            ar: 'دكتوراه مهنية في التأمين والأخطاء الطبية والمهنية',
          },
        ],
      },
    ],
  },
  // Section 6: Our Management Team
  managementSection: {
    tagline: {
      en: 'OUR LEADERSHIP & MANAGEMENT',
      ar: 'فريق الإدارة والقيادة',
    },
    title: {
      en: 'Our Management Team',
      ar: 'فريق الإدارة لدينا',
    },
    description: {
      en: 'Specialized executive leadership across our three group divisions.',
      ar: 'قيادة تنفيذية متخصصة عبر أقسام مجموعتنا الثلاثة.',
    },
    divisions: [
      {
        id: 'div-1',
        badge: 'PI',
        companyName: {
          en: 'Projects Innovator',
          ar: 'مبتكر المشاريع',
        },
        description: {
          en: 'Delivering innovative construction and infrastructure solutions that shape modern spaces and build a better future.',
          ar: 'تقديم حلول بناء وبنية تحتية مبتكرة تشكل المساحات الحديثة وتبني مستقبلاً أفضل.',
        },
        linkText: {
          en: 'Projects Innovator ↗',
          ar: 'مبتكر المشاريع ↗',
        },
        linkUrl: '/projects-innovator',
        logoUrl: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=200&q=80',
        members: [
          {
            id: 'member-1-1',
            name: { en: 'Management Member 1', ar: 'عضو الإدارة 1' },
            role: { en: 'General Manager', ar: 'المدير العام' },
            specification: { en: '', ar: '' },
            image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
          },
          {
            id: 'member-1-2',
            name: { en: 'Management Member 2', ar: 'عضو الإدارة 2' },
            role: { en: 'Operations Manager', ar: 'مدير العمليات' },
            specification: { en: '', ar: '' },
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
          },
        ],
      },
      {
        id: 'div-2',
        badge: 'AT',
        companyName: {
          en: 'Attractive',
          ar: 'أتراكتيف',
        },
        description: {
          en: 'A diversified business group driving excellence across healthcare, construction, trading, and investment.',
          ar: 'مجموعة أعمال متنوعة تقود التميز عبر الرعاية الصحية، البناء، التجارة، والاستثمار.',
        },
        linkText: {
          en: 'Attractive ↗',
          ar: 'أتراكتيف ↗',
        },
        linkUrl: '/attractive',
        logoUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=200&q=80',
        members: [
          {
            id: 'member-2-1',
            name: { en: 'Management Member 1', ar: 'عضو الإدارة 1' },
            role: { en: 'General Manager', ar: 'المدير العام' },
            specification: { en: '', ar: '' },
            image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
          },
          {
            id: 'member-2-2',
            name: { en: 'Management Member 2', ar: 'عضو الإدارة 2' },
            role: { en: 'Operations Manager', ar: 'مدير العمليات' },
            specification: { en: '', ar: '' },
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
          },
        ],
      },
      {
        id: 'div-3',
        badge: 'MI',
        companyName: {
          en: 'Medics Innovator',
          ar: 'ميديكس إنوفيتور',
        },
        description: {
          en: 'Advancing healthcare through trusted medical solutions, quality healthcare products, and a commitment to better patient outcomes.',
          ar: 'الارتقاء بالرعاية الصحية من خلال حلول طبية موثوقة ومنتجات رعاية صحية عالية الجودة والتزام بنتائج أفضل للمرضى.',
        },
        linkText: {
          en: 'Medics Innovator ↗',
          ar: 'ميديكس إنوفيتور ↗',
        },
        linkUrl: '/medics-innovator',
        logoUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=200&q=80',
        members: [
          {
            id: 'member-3-1',
            name: { en: 'Management Member 1', ar: 'عضو الإدارة 1' },
            role: { en: 'General Manager', ar: 'المدير العام' },
            specification: { en: '', ar: '' },
            image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
          },
          {
            id: 'member-3-2',
            name: { en: 'Management Member 2', ar: 'عضو الإدارة 2' },
            role: { en: 'Operations Manager', ar: 'مدير العمليات' },
            specification: { en: '', ar: '' },
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
          },
        ],
      },
    ],
  },
  // Call to Action Banner
  bannerSection: {
    tagline: {
      en: "LET'S WORK TOGETHER",
      ar: 'لنعمل معاً',
    },
    title: {
      en: "Let's Build Something That Moves Business Forward.",
      ar: 'دعنا نبني شيئاً يدفع الأعمال إلى الأمام.',
    },
    description: {
      en: 'Looking for medical products, equipment, pharmaceutical solutions, or business services? Our team is ready to help you find what you need.',
      ar: 'هل تبحث عن منتجات طبية أو معدات أو حلول صيدلانية أو خدمات أعمال؟ فريقنا جاهز لمساعدتك في العثور على ما تحتاجه.',
    },
    primaryButtonText: {
      en: 'Get a Quote',
      ar: 'احصل على عرض سعر',
    },
    primaryButtonUrl: '/contact',
    secondaryButtonText: {
      en: 'Contact Us',
      ar: 'اتصل بنا',
    },
    secondaryButtonUrl: '/contact',
  },
};

export const getCmsAbout = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    let data = await CmsAbout.findOne().lean();

    if (!data) {
      data = await CmsAbout.create(defaultCmsAboutData);
    } else {
      // Smoothly populate missing sections if an older version of document exists in DB
      let modified = false;
      const merged: any = { ...defaultCmsAboutData, ...data };
      const unsetFields: Record<string, 1> = {};

      if (!data.visionSection || !Array.isArray(data.visionSection.points) || data.visionSection.points.length === 0) {
        merged.visionSection = defaultCmsAboutData.visionSection;
        modified = true;
      }
      if (!data.missionSection || !Array.isArray(data.missionSection.points) || data.missionSection.points.length === 0) {
        merged.missionSection = defaultCmsAboutData.missionSection;
        modified = true;
      }
      if (!data.valuesSection || !Array.isArray(data.valuesSection.items) || data.valuesSection.items.length === 0) {
        merged.valuesSection = defaultCmsAboutData.valuesSection;
        modified = true;
      }
      if (!data.leadershipSection || !data.leadershipSection.leaders || data.leadershipSection.leaders.length === 0) {
        merged.leadershipSection = defaultCmsAboutData.leadershipSection;
        modified = true;
      } else {
        const ls: any = { ...data.leadershipSection };
        let lsModified = false;
        const legacyPoints = Array.isArray(ls.points) ? ls.points : [];
        const normalizedLeaders = ls.leaders.map((leader: any, idx: number) => {
          if (Array.isArray(leader?.points) && (idx !== 0 || leader.points.length > 0)) {
            return leader;
          }
          lsModified = true;
          if (idx === 0) {
            return {
              ...leader,
              points: legacyPoints.length > 0 ? legacyPoints : defaultCmsAboutData.leadershipSection.leaders[0].points,
            };
          }
          return {
            ...leader,
            points: Array.isArray(leader?.points) ? leader.points : [],
          };
        });
        if (lsModified) {
          ls.leaders = normalizedLeaders;
        }
        if (ls.points !== undefined) {
          delete ls.points;
          lsModified = true;
        }
        if (ls.title !== undefined) {
          delete ls.title;
          lsModified = true;
        }
        if (ls.description !== undefined) {
          delete ls.description;
          lsModified = true;
        }
        if (lsModified) {
          merged.leadershipSection = ls;
          modified = true;
        }
      }
      if (!data.managementSection || !data.managementSection.divisions || data.managementSection.divisions.length === 0) {
        merged.managementSection = defaultCmsAboutData.managementSection;
        modified = true;
      } else {
        let divChanged = false;
        const normalizedDivisions = data.managementSection.divisions.map((div: any) => ({
          ...div,
          members: Array.isArray(div.members)
            ? div.members.map((m: any) => {
                if (m.specification === undefined) {
                  divChanged = true;
                  return { ...m, specification: { en: '', ar: '' } };
                }
                return m;
              })
            : [],
        }));
        if (divChanged) {
          merged.managementSection = {
            ...data.managementSection,
            divisions: normalizedDivisions,
          };
          modified = true;
        }
      }
      if (!data.bannerSection || !data.bannerSection.title?.en) {
        merged.bannerSection = defaultCmsAboutData.bannerSection;
        modified = true;
      }

      for (const removedKey of ['impactSection', 'coreValuesSection', 'historySection', 'purposeSection'] as const) {
        if ((data as any)[removedKey] !== undefined) {
          delete merged[removedKey];
          unsetFields[removedKey] = 1;
          modified = true;
        }
      }

      if (modified) {
        const updateQuery: any = { $set: merged };
        if (Object.keys(unsetFields).length > 0) {
          updateQuery.$unset = unsetFields;
        }
        await CmsAbout.updateOne({}, updateQuery);
        data = merged;
      }
    }

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCmsAbout = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const payload = { ...(req.body || {}) };
    delete payload.impactSection;
    delete payload.coreValuesSection;
    delete payload.historySection;
    delete payload.purposeSection;
    if (payload.leadershipSection && typeof payload.leadershipSection === 'object') {
      const { title: _t, description: _d, points: _p, ...restLeadership } = payload.leadershipSection;
      if (Array.isArray(restLeadership.leaders)) {
        restLeadership.leaders = restLeadership.leaders.map((leader: any) => ({
          ...leader,
          points: Array.isArray(leader?.points) ? leader.points : [],
        }));
      }
      payload.leadershipSection = restLeadership;
    }

    const updated = await CmsAbout.findOneAndUpdate(
      {},
      {
        $set: payload,
        $unset: {
          impactSection: 1,
          coreValuesSection: 1,
          historySection: 1,
          purposeSection: 1,
        },
      },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'CMS About Us content updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};
