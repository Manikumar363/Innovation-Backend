import mongoose, { Document, Schema } from 'mongoose';

export interface IBilingualText {
  en: string;
  ar: string;
}

// Section 1: Page Header
export interface IAboutHeaderSection {
  title: IBilingualText;
  description: IBilingualText;
}

// Section 2: Heritage / Story
export interface IAboutHeritageSection {
  tagline: IBilingualText;
  title: IBilingualText;
  description: IBilingualText;
  image: string;
  badgeYear: string;
  badgeText: IBilingualText;
}

// Vision & Mission Point
export interface IAboutPointItem {
  id?: string;
  en: string;
  ar: string;
}

export interface IAboutVisionSection {
  title: IBilingualText;
  points: IAboutPointItem[];
}

export interface IAboutMissionSection {
  title: IBilingualText;
  points: IAboutPointItem[];
}

export interface IAboutValueItem {
  id?: string;
  value: IBilingualText;
  description: IBilingualText;
}

export interface IAboutValuesSection {
  title: IBilingualText;
  items: IAboutValueItem[];
}

// Section 3: Journey / Milestones
export interface IAboutJourneyItem {
  id?: string;
  number: string;
  title: IBilingualText;
  description: IBilingualText;
}

export interface IAboutJourneySection {
  tagline: IBilingualText;
  title: IBilingualText;
  description: IBilingualText;
  items: IAboutJourneyItem[];
}

// Section 5: Our Leadership
export interface IAboutLeaderItem {
  id?: string;
  name: IBilingualText;
  role: IBilingualText;
  image: string;
  points: IAboutPointItem[];
}

export interface IAboutLeadershipSection {
  tagline: IBilingualText;
  leaders: IAboutLeaderItem[];
}

// Section 6: Our Management Team
export interface IAboutManagementMember {
  id?: string;
  name: IBilingualText;
  role: IBilingualText;
  specification?: IBilingualText;
  image: string;
}

export interface IAboutManagementDivision {
  id?: string;
  badge: string; // e.g. "PI", "AT", "MI"
  companyName: IBilingualText;
  description: IBilingualText;
  linkText: IBilingualText;
  linkUrl: string;
  logoUrl?: string;
  members: IAboutManagementMember[];
}

export interface IAboutManagementSection {
  tagline: IBilingualText;
  title: IBilingualText;
  description: IBilingualText;
  divisions: IAboutManagementDivision[];
}

// Call to Action Banner
export interface IAboutBannerSection {
  tagline: IBilingualText;
  title: IBilingualText;
  description: IBilingualText;
  primaryButtonText: IBilingualText;
  primaryButtonUrl: string;
  secondaryButtonText: IBilingualText;
  secondaryButtonUrl: string;
}

export interface ICmsAbout extends Document {
  headerSection: IAboutHeaderSection;
  heritageSection: IAboutHeritageSection;
  visionSection: IAboutVisionSection;
  missionSection: IAboutMissionSection;
  valuesSection: IAboutValuesSection;
  journeySection: IAboutJourneySection;
  leadershipSection: IAboutLeadershipSection;
  managementSection: IAboutManagementSection;
  bannerSection: IAboutBannerSection;
  updatedAt: Date;
  createdAt: Date;
}

const BilingualSchema = new Schema(
  {
    en: { type: String, default: '' },
    ar: { type: String, default: '' },
  },
  { _id: false }
);

const CmsAboutSchema = new Schema<ICmsAbout>(
  {
    headerSection: {
      title: { type: BilingualSchema, default: () => ({ en: 'About Us', ar: 'من نحن' }) },
      description: {
        type: BilingualSchema,
        default: () => ({
          en: 'Discover our heritage, explore our journey of evolution, and learn about the vision, values, and leadership that drive our commitment to innovation and excellence.',
          ar: 'اكتشف تراثنا، واستكشف مسيرة تطورنا، وتعرف على الرؤية والقيم والقيادة التي تقود التزامنا بالابتكار والتميز.',
        }),
      },
    },
    heritageSection: {
      tagline: { type: BilingualSchema, default: () => ({ en: 'OUR HERITAGE', ar: 'تراثنا وعراقتنا' }) },
      title: { type: BilingualSchema, default: () => ({ en: 'Built on Trust. Driven by Ambition.', ar: 'مبني على الثقة. مدفوع بالطموح.' }) },
      description: {
        type: BilingualSchema,
        default: () => ({
          en: 'Mobtaker Group brings together specialized businesses under a shared commitment to excellence, trusted partnerships, and sustainable growth.',
          ar: 'تجمع مجموعة مبتكر بين الشركات المتخصصة تحت التزام مشترك بالتميز والشراكات الموثوقة والنمو المستدام.',
        }),
      },
      image: {
        type: String,
        default: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=80',
      },
      badgeYear: { type: String, default: '2017' },
      badgeText: { type: BilingualSchema, default: () => ({ en: 'Established', ar: 'سنة التأسيس' }) },
    },
    visionSection: {
      title: { type: BilingualSchema, default: () => ({ en: 'Our Vision', ar: 'رؤيتنا' }) },
      points: [
        {
          id: { type: String, default: 'vision-pt-1' },
          en: {
            type: String,
            default: 'To be the most trusted diversified group in Iraq and the region, known for quality, integrity and lasting partnerships.',
          },
          ar: {
            type: String,
            default: 'أن نكون المجموعة المتنوعة الأكثر ثقة في العراق والمنطقة، المعروفة بالجودة والنزاهة والشراكات الدائمة.',
          },
        },
      ],
    },
    missionSection: {
      title: { type: BilingualSchema, default: () => ({ en: 'Our Mission', ar: 'رسالتنا' }) },
      points: [
        {
          id: { type: String, default: 'mission-pt-1' },
          en: {
            type: String,
            default: 'To deliver reliable products, professional management and complete project solutions that improve healthcare and strengthen businesses, while creating long-term value for our clients, partners and community.',
          },
          ar: {
            type: String,
            default: 'تقديم منتجات موثوقة وإدارة احترافية وحلول مشاريع متكاملة تسهم في تحسين الرعاية الصحية وتعزيز الأعمال، مع خلق قيمة طويلة الأمد لعملائنا وشركائنا ومجتمعنا.',
          },
        },
      ],
    },
    valuesSection: {
      title: { type: BilingualSchema, default: () => ({ en: 'Our Values', ar: 'قيمنا' }) },
      items: [
        {
          id: { type: String, default: 'val-item-1' },
          value: { type: BilingualSchema, default: () => ({ en: 'Integrity', ar: 'النزاهة' }) },
          description: {
            type: BilingualSchema,
            default: () => ({
              en: 'We act honestly and transparently in every contract and relationship.',
              ar: 'نتصرف بصدق وشفافية في كل عقد وعلاقة.',
            }),
          },
        },
        {
          id: { type: String, default: 'val-item-2' },
          value: { type: BilingualSchema, default: () => ({ en: 'Quality', ar: 'الجودة' }) },
          description: {
            type: BilingualSchema,
            default: () => ({
              en: 'We work only with certified products and proven standards.',
              ar: 'نعمل فقط بمنتجات معتمدة ومعايير مثبتة.',
            }),
          },
        },
        {
          id: { type: String, default: 'val-item-3' },
          value: { type: BilingualSchema, default: () => ({ en: 'Partnership', ar: 'الشراكة' }) },
          description: {
            type: BilingualSchema,
            default: () => ({
              en: 'We treat our clients and partners as long-term allies.',
              ar: 'نتعامل مع عملائنا وشركائنا كحلفاء على المدى الطويل.',
            }),
          },
        },
        {
          id: { type: String, default: 'val-item-4' },
          value: { type: BilingualSchema, default: () => ({ en: 'Commitment', ar: 'الالتزام' }) },
          description: {
            type: BilingualSchema,
            default: () => ({
              en: 'We deliver on time and keep our promises.',
              ar: 'نلتزم بالمواعيد المحددة ونفي بوعودنا.',
            }),
          },
        },
        {
          id: { type: String, default: 'val-item-5' },
          value: { type: BilingualSchema, default: () => ({ en: 'Innovation', ar: 'الابتكار' }) },
          description: {
            type: BilingualSchema,
            default: () => ({
              en: "We look for better, smarter ways to solve our clients' problems.",
              ar: 'نبحث عن طرق أفضل وأكثر ذكاءً لحل مشكلات عملائنا.',
            }),
          },
        },
        {
          id: { type: String, default: 'val-item-6' },
          value: { type: BilingualSchema, default: () => ({ en: 'Responsibility', ar: 'المسؤولية' }) },
          description: {
            type: BilingualSchema,
            default: () => ({
              en: 'We care about patients, communities and the environment.',
              ar: 'نهتم بالمرضى والمجتمعات والبيئة.',
            }),
          },
        },
      ],
    },
    journeySection: {
      tagline: { type: BilingualSchema, default: () => ({ en: 'OUR JOURNEY', ar: 'مسيرتنا' }) },
      title: { type: BilingualSchema, default: () => ({ en: 'Evolving Through Opportunity', ar: 'التطور من خلال الفرص' }) },
      description: {
        type: BilingualSchema,
        default: () => ({
          en: 'Our journey reflects a commitment to adapting, expanding, and creating lasting value across industries.',
          ar: 'تعكس مسيرتنا التزاماً بالتكيف والتوسع وخلق قيمة دائمة عبر مختلف القطاعات.',
        }),
      },
      items: [
        {
          id: { type: String, default: 'journey-1' },
          number: { type: String, default: '01' },
          title: {
            type: BilingualSchema,
            default: () => ({ en: 'Building a Strong Foundation', ar: 'بناء أساس قوي' }),
          },
          description: {
            type: BilingualSchema,
            default: () => ({
              en: 'Establishing trusted relationships and developing a foundation for sustainable business growth.',
              ar: 'بناء علاقات موثوقة وتطوير أساس لنمو الأعمال المستدام.',
            }),
          },
        },
        {
          id: { type: String, default: 'journey-2' },
          number: { type: String, default: '02' },
          title: {
            type: BilingualSchema,
            default: () => ({ en: 'Expanding Our Horizons', ar: 'توسيع آفاقنا' }),
          },
          description: {
            type: BilingualSchema,
            default: () => ({
              en: 'Growing across specialized sectors and exploring opportunities through strategic partnerships.',
              ar: 'النمو عبر القطاعات المتخصصة واستكشاف الفرص من خلال الشراكات الاستراتيجية.',
            }),
          },
        },
      ],
    },
    leadershipSection: {
      tagline: { type: BilingualSchema, default: () => ({ en: 'OUR LEADERSHIP', ar: 'قيادتنا' }) },
      leaders: {
        type: [
          {
            id: { type: String, default: 'leader-1' },
            name: { type: BilingualSchema, default: () => ({ en: 'Dr. Ahmed Dhahir', ar: 'د. أحمد ظاهر' }) },
            role: { type: BilingualSchema, default: () => ({ en: 'Founder & CEO', ar: 'المؤسس والرئيس التنفيذي' }) },
            image: {
              type: String,
              default: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
            },
            points: [
              {
                id: { type: String, default: '' },
                en: { type: String, default: '' },
                ar: { type: String, default: '' },
              },
            ],
          },
        ],
        default: () => [
          {
            id: 'leader-1',
            name: { en: 'Dr. Ahmed Dhahir', ar: 'د. أحمد ظاهر' },
            role: { en: 'Founder & CEO', ar: 'المؤسس والرئيس التنفيذي' },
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
    },
    managementSection: {
      tagline: { type: BilingualSchema, default: () => ({ en: 'OUR LEADERSHIP & MANAGEMENT', ar: 'فريق الإدارة والقيادة' }) },
      title: { type: BilingualSchema, default: () => ({ en: 'Our Management Team', ar: 'فريق الإدارة لدينا' }) },
      description: {
        type: BilingualSchema,
        default: () => ({
          en: 'Specialized executive leadership across our three group divisions.',
          ar: 'قيادة تنفيذية متخصصة عبر أقسام مجموعتنا الثلاثة.',
        }),
      },
      divisions: [
        {
          id: { type: String, default: 'div-1' },
          badge: { type: String, default: 'PI' },
          companyName: { type: BilingualSchema, default: () => ({ en: 'Projects Innovator', ar: 'مبتكر المشاريع' }) },
          description: {
            type: BilingualSchema,
            default: () => ({
              en: 'Delivering innovative construction and infrastructure solutions that shape modern spaces and build a better future.',
              ar: 'تقديم حلول بناء وبنية تحتية مبتكرة تشكل المساحات الحديثة وتبني مستقبلاً أفضل.',
            }),
          },
          linkText: { type: BilingualSchema, default: () => ({ en: 'Projects Innovator ↗', ar: 'مبتكر المشاريع ↗' }) },
          linkUrl: { type: String, default: '/projects-innovator' },
          logoUrl: { type: String, default: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=200&q=80' },
          members: [
            {
              id: { type: String, default: 'member-1-1' },
              name: { type: BilingualSchema, default: () => ({ en: 'Management Member 1', ar: 'عضو الإدارة 1' }) },
              role: { type: BilingualSchema, default: () => ({ en: 'General Manager', ar: 'المدير العام' }) },
              specification: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
              image: { type: String, default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80' },
            },
            {
              id: { type: String, default: 'member-1-2' },
              name: { type: BilingualSchema, default: () => ({ en: 'Management Member 2', ar: 'عضو الإدارة 2' }) },
              role: { type: BilingualSchema, default: () => ({ en: 'Operations Manager', ar: 'مدير العمليات' }) },
              specification: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
              image: { type: String, default: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80' },
            },
          ],
        },
        {
          id: { type: String, default: 'div-2' },
          badge: { type: String, default: 'AT' },
          companyName: { type: BilingualSchema, default: () => ({ en: 'Attractive', ar: 'أتراكتيف' }) },
          description: {
            type: BilingualSchema,
            default: () => ({
              en: 'A diversified business group driving excellence across healthcare, construction, trading, and investment.',
              ar: 'مجموعة أعمال متنوعة تقود التميز عبر الرعاية الصحية، البناء، التجارة، والاستثمار.',
            }),
          },
          linkText: { type: BilingualSchema, default: () => ({ en: 'Attractive ↗', ar: 'أتراكتيف ↗' }) },
          linkUrl: { type: String, default: '/attractive' },
          logoUrl: { type: String, default: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=200&q=80' },
          members: [
            {
              id: { type: String, default: 'member-2-1' },
              name: { type: BilingualSchema, default: () => ({ en: 'Management Member 1', ar: 'عضو الإدارة 1' }) },
              role: { type: BilingualSchema, default: () => ({ en: 'General Manager', ar: 'المدير العام' }) },
              specification: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
              image: { type: String, default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80' },
            },
            {
              id: { type: String, default: 'member-2-2' },
              name: { type: BilingualSchema, default: () => ({ en: 'Management Member 2', ar: 'عضو الإدارة 2' }) },
              role: { type: BilingualSchema, default: () => ({ en: 'Operations Manager', ar: 'مدير العمليات' }) },
              specification: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
              image: { type: String, default: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80' },
            },
          ],
        },
        {
          id: { type: String, default: 'div-3' },
          badge: { type: String, default: 'MI' },
          companyName: { type: BilingualSchema, default: () => ({ en: 'Medics Innovator', ar: 'ميديكس إنوفيتور' }) },
          description: {
            type: BilingualSchema,
            default: () => ({
              en: 'Advancing healthcare through trusted medical solutions, quality healthcare products, and a commitment to better patient outcomes.',
              ar: 'الارتقاء بالرعاية الصحية من خلال حلول طبية موثوقة ومنتجات رعاية صحية عالية الجودة والتزام بنتائج أفضل للمرضى.',
            }),
          },
          linkText: { type: BilingualSchema, default: () => ({ en: 'Medics Innovator ↗', ar: 'ميديكس إنوفيتور ↗' }) },
          linkUrl: { type: String, default: '/medics-innovator' },
          logoUrl: { type: String, default: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=200&q=80' },
          members: [
            {
              id: { type: String, default: 'member-3-1' },
              name: { type: BilingualSchema, default: () => ({ en: 'Management Member 1', ar: 'عضو الإدارة 1' }) },
              role: { type: BilingualSchema, default: () => ({ en: 'General Manager', ar: 'المدير العام' }) },
              specification: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
              image: { type: String, default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80' },
            },
            {
              id: { type: String, default: 'member-3-2' },
              name: { type: BilingualSchema, default: () => ({ en: 'Management Member 2', ar: 'عضو الإدارة 2' }) },
              role: { type: BilingualSchema, default: () => ({ en: 'Operations Manager', ar: 'مدير العمليات' }) },
              specification: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
              image: { type: String, default: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80' },
            },
          ],
        },
      ],
    },
    bannerSection: {
      tagline: { type: BilingualSchema, default: () => ({ en: "LET'S WORK TOGETHER", ar: 'لنعمل معاً' }) },
      title: { type: BilingualSchema, default: () => ({ en: "Let's Build Something That Moves Business Forward.", ar: 'دعنا نبني شيئاً يدفع الأعمال إلى الأمام.' }) },
      description: {
        type: BilingualSchema,
        default: () => ({
          en: 'Looking for medical products, equipment, pharmaceutical solutions, or business services? Our team is ready to help you find what you need.',
          ar: 'هل تبحث عن منتجات طبية أو معدات أو حلول صيدلانية أو خدمات أعمال؟ فريقنا جاهز لمساعدتك في العثور على ما تحتاجه.',
        }),
      },
      primaryButtonText: { type: BilingualSchema, default: () => ({ en: 'Get a Quote', ar: 'احصل على عرض سعر' }) },
      primaryButtonUrl: { type: String, default: '/contact' },
      secondaryButtonText: { type: BilingualSchema, default: () => ({ en: 'Contact Us', ar: 'اتصل بنا' }) },
      secondaryButtonUrl: { type: String, default: '/contact' },
    },
  },
  { timestamps: true }
);

export const CmsAbout = mongoose.model<ICmsAbout>('CmsAbout', CmsAboutSchema);
