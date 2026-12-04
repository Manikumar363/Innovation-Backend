import mongoose, { Document, Schema } from 'mongoose';

export interface IBilingualText {
  en: string;
  ar: string;
}

const BilingualTextSchema = new Schema<IBilingualText>(
  {
    en: { type: String, trim: true, default: '' },
    ar: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

export interface ICmsParentCompany extends Document {
  websiteName: IBilingualText;
  logo: string;
  image: string;
  shortDescription: IBilingualText;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CmsParentCompanySchema = new Schema<ICmsParentCompany>(
  {
    websiteName: {
      type: BilingualTextSchema,
      default: () => ({ en: '', ar: '' }),
    },
    logo: {
      type: String,
      trim: true,
      default: '',
    },
    image: {
      type: String,
      trim: true,
      default: '',
    },
    shortDescription: {
      type: BilingualTextSchema,
      default: () => ({ en: '', ar: '' }),
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    collection: 'cms_parent_company',
  }
);

export const CmsParentCompany = mongoose.model<ICmsParentCompany>(
  'CmsParentCompany',
  CmsParentCompanySchema
);
