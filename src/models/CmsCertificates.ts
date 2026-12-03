import mongoose, { Document, Schema } from 'mongoose';

export interface IBilingualText {
  en: string;
  ar: string;
}

export interface ICertificateItem {
  id: string;
  certificate: IBilingualText;
  holder: IBilingualText;
  number: string;
  scope: IBilingualText;
  issued: IBilingualText;
  expires: IBilingualText;
  imageUrl: string;
  pdfUrl: string;
  order?: number;
  isActive?: boolean;
}

export interface ICmsCertificates extends Document {
  tagline: IBilingualText;
  title: IBilingualText;
  description: IBilingualText;
  certificates: ICertificateItem[];
  isActive: boolean;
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

const CertificateItemSchema = new Schema(
  {
    id: { type: String, required: true },
    certificate: { type: BilingualSchema, required: true },
    holder: { type: BilingualSchema, required: true },
    number: { type: String, default: '' },
    scope: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
    issued: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
    expires: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
    imageUrl: { type: String, default: '' },
    pdfUrl: { type: String, default: '' },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { _id: false }
);

const CmsCertificatesSchema = new Schema<ICmsCertificates>(
  {
    tagline: {
      type: BilingualSchema,
      default: () => ({
        en: 'ACCREDITATIONS & CERTIFICATIONS',
        ar: 'الاعتمادات والشهادات',
      }),
    },
    title: {
      type: BilingualSchema,
      default: () => ({
        en: 'Our Certificates',
        ar: 'شهاداتنا',
      }),
    },
    description: {
      type: BilingualSchema,
      default: () => ({
        en: 'International quality management certifications and regulatory accreditations.',
        ar: 'شهادات إدارة الجودة الدولية والاعتمادات التنظيمية.',
      }),
    },
    certificates: {
      type: [CertificateItemSchema],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    collection: 'cmscertificates',
  }
);

export const CmsCertificates = mongoose.model<ICmsCertificates>(
  'CmsCertificates',
  CmsCertificatesSchema
);
export default CmsCertificates;
