import mongoose, { Document, Schema } from 'mongoose';

export interface IBilingualText {
  en: string;
  ar: string;
}

export interface IKeyFigureItem {
  id?: string;
  figure: number;
  label: IBilingualText;
}

export interface ICmsKeyFigures extends Document {
  tagline: IBilingualText;
  title: IBilingualText;
  description?: IBilingualText;
  figures: IKeyFigureItem[];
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

export const KeyFigureItemSchema = new Schema(
  {
    id: { type: String, default: '' },
    figure: { type: Number, required: true, default: 0 },
    label: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
  },
  { _id: false }
);

const CmsKeyFiguresSchema = new Schema<ICmsKeyFigures>(
  {
    tagline: {
      type: BilingualSchema,
      default: () => ({ en: 'KEY FIGURES', ar: 'أرقام رئيسية' }),
    },
    title: {
      type: BilingualSchema,
      default: () => ({ en: 'Key Figures', ar: 'الأرقام الرئيسية' }),
    },
    description: {
      type: BilingualSchema,
      default: () => ({
        en: 'Measurable milestones across healthcare, infrastructure, and global supply partnerships.',
        ar: 'إنجازات ملموسة عبر قطاعات الرعاية الصحية والبنية التحتية وشراكات التوريد العالمية.',
      }),
    },
    figures: {
      type: [KeyFigureItemSchema],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    collection: 'cmskeyfigures',
  }
);

export const CmsKeyFigures = mongoose.model<ICmsKeyFigures>('CmsKeyFigures', CmsKeyFiguresSchema);
export default CmsKeyFigures;
