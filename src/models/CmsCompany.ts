import mongoose, { Schema, Document } from 'mongoose';

export interface IBilingualText {
  en: string;
  ar: string;
}

export interface ICompanyHeaderSection {
  title: IBilingualText;
  description: IBilingualText;
}

export interface ICompanyGroupEntity {
  id?: string;
  entity: IBilingualText;
  location: IBilingualText;
  role: IBilingualText;
}

export interface ICompanyGroupStructureSection {
  title: IBilingualText;
  entities: ICompanyGroupEntity[];
}

export interface ICompanyPointItem {
  id?: string;
  en: string;
  ar: string;
}

export interface ICompanyPointsSection {
  title: IBilingualText;
  points: ICompanyPointItem[];
}

export interface ICompanyDownloadBox {
  title: IBilingualText;
  description: IBilingualText;
  buttonText: IBilingualText;
  pdfUrl: string;
  pdfName?: string;
}

export interface ICmsCompany extends Document {
  headerSection: ICompanyHeaderSection;
  groupStructureSection: ICompanyGroupStructureSection;
  capabilitiesSection: ICompanyPointsSection;
  achievementsSection: ICompanyPointsSection;
  accreditationsSection: ICompanyPointsSection;
  downloadBox: ICompanyDownloadBox;
  createdAt: Date;
  updatedAt: Date;
}

const BilingualSchema = new Schema(
  {
    en: { type: String, default: '' },
    ar: { type: String, default: '' },
  },
  { _id: false }
);

const CompanyGroupEntitySchema = new Schema(
  {
    id: { type: String },
    entity: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
    location: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
    role: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
  },
  { _id: false }
);

const CompanyPointSchema = new Schema(
  {
    id: { type: String },
    en: { type: String, default: '' },
    ar: { type: String, default: '' },
  },
  { _id: false }
);

const CmsCompanySchema = new Schema<ICmsCompany>(
  {
    headerSection: {
      title: { type: BilingualSchema, default: () => ({ en: 'Company Profile', ar: 'ملف الشركة' }) },
      description: {
        type: BilingualSchema,
        default: () => ({
          en: 'Learn more about Mobtaker Group, our vision, and our commitment to innovation and sustainable growth.',
          ar: 'تعرف أكثر على مجموعة مبتكر، ورؤيتنا، والتزامنا بالابتكار والنمو المستدام.',
        }),
      },
    },

    groupStructureSection: {
      title: { type: BilingualSchema, default: () => ({ en: 'Group Structure', ar: 'هيكل المجموعة' }) },
      entities: { type: [CompanyGroupEntitySchema], default: [] },
    },

    capabilitiesSection: {
      title: { type: BilingualSchema, default: () => ({ en: 'Our Capabilities', ar: 'قدراتنا وإمكانياتنا' }) },
      points: { type: [CompanyPointSchema], default: [] },
    },

    achievementsSection: {
      title: { type: BilingualSchema, default: () => ({ en: 'Selected Achievements', ar: 'أبرز الإنجازات' }) },
      points: { type: [CompanyPointSchema], default: [] },
    },

    accreditationsSection: {
      title: {
        type: BilingualSchema,
        default: () => ({ en: 'Accreditations and Registrations', ar: 'الاعتمادات والتسجيلات' }),
      },
      points: { type: [CompanyPointSchema], default: [] },
    },

    downloadBox: {
      title: {
        type: BilingualSchema,
        default: () => ({
          en: 'Download Our Company Profile',
          ar: 'تحميل ملف الشركة التعريفي',
        }),
      },
      description: {
        type: BilingualSchema,
        default: () => ({
          en: 'Explore our company overview, group structure, capabilities, achievements, and accreditations in our company profile document.',
          ar: 'استكشف نظرة عامة على شركتنا وهيكل المجموعة والقدرات والإنجازات والاعتمادات في وثيقة ملف الشركة.',
        }),
      },
      buttonText: {
        type: BilingualSchema,
        default: () => ({
          en: 'Download Company Profile (PDF)',
          ar: 'تحميل ملف الشركة (PDF)',
        }),
      },
      pdfUrl: { type: String, default: '' },
      pdfName: { type: String, default: 'Mobtaker-Group-Profile.pdf' },
    },
  },
  { timestamps: true }
);

export const CmsCompany = mongoose.model<ICmsCompany>('CmsCompany', CmsCompanySchema);
export default CmsCompany;

