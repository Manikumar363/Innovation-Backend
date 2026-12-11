import mongoose, { Schema, Document } from 'mongoose';

export interface IBilingualText {
  en: string;
  ar: string;
}

export interface IShopProductBadge {
  id?: string;
  en: string;
  ar: string;
}

export interface IShopProductSpecification {
  id?: string;
  label: IBilingualText;
  value: IBilingualText;
}

export interface IShopProduct {
  id?: string;
  slug?: string;
  image: string;
  images: string[];
  brand: IBilingualText;
  name: IBilingualText;
  description: IBilingualText;
  productDescription: IBilingualText;
  specifications: IShopProductSpecification[];
  badges: IShopProductBadge[];
  categories?: string[];
  categoriesAr?: string[];
  category?: string;
  categoryAr?: string;
  countryOfOrigin?: string;
  certifications?: string[];
  productType?: string;
  productTypeAr?: string;
  pricingType?: string;
  priceUsd?: string;
  manufacturer?: string;
  manufacturerAr?: string;
  verificationRequired?: boolean;
  isPharmaceutical?: boolean;
  mohRegistrationNo?: string;
  genericName?: string;
  genericNameAr?: string;
  dosageForm?: string;
  dosageFormAr?: string;
  dosageFormStrength?: string;
  dosageFormStrengthAr?: string;
  warranty?: string;
  division?: string;
  buttonText: IBilingualText;
  buttonUrl: string;
}

export interface IShopHeaderSection {
  title: IBilingualText;
  description: IBilingualText;
  products: IShopProduct[];
}

export interface ICmsShop extends Document {
  headerSection: IShopHeaderSection;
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

const ShopProductBadgeSchema = new Schema(
  {
    id: { type: String },
    en: { type: String, default: '' },
    ar: { type: String, default: '' },
  },
  { _id: false }
);

const ShopProductSpecificationSchema = new Schema(
  {
    id: { type: String },
    label: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
    value: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
  },
  { _id: false }
);

const ShopProductSchema = new Schema(
  {
    id: { type: String },
    slug: { type: String, default: '' },
    image: { type: String, default: '' },
    images: { type: [String], default: [] },
    brand: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
    name: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
    description: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
    productDescription: { type: BilingualSchema, default: () => ({ en: '', ar: '' }) },
    specifications: { type: [ShopProductSpecificationSchema], default: [] },
    badges: { type: [ShopProductBadgeSchema], default: [] },
    categories: { type: [String], default: [] },
    categoriesAr: { type: [String], default: [] },
    category: { type: String, default: '' },
    categoryAr: { type: String, default: '' },
    countryOfOrigin: { type: String, default: '' },
    certifications: { type: [String], default: [] },
    productType: { type: String, default: '' },
    productTypeAr: { type: String, default: '' },
    pricingType: { type: String, default: 'Quote Only' },
    priceUsd: { type: String, default: '' },
    manufacturer: { type: String, default: '' },
    manufacturerAr: { type: String, default: '' },
    verificationRequired: { type: Boolean, default: false },
    isPharmaceutical: { type: Boolean, default: false },
    mohRegistrationNo: { type: String, default: '' },
    genericName: { type: String, default: '' },
    genericNameAr: { type: String, default: '' },
    dosageForm: { type: String, default: '' },
    dosageFormAr: { type: String, default: '' },
    dosageFormStrength: { type: String, default: '' },
    dosageFormStrengthAr: { type: String, default: '' },
    warranty: { type: String, default: '' },
    division: { type: String, default: '' },
    buttonText: {
      type: BilingualSchema,
      default: () => ({ en: 'Request a Quote', ar: 'طلب عرض أسعار' }),
    },
    buttonUrl: { type: String, default: '/contact' },
  },
  { _id: false }
);

const CmsShopSchema = new Schema(
  {
    headerSection: {
      title: { type: BilingualSchema, default: () => ({ en: 'Our Products', ar: 'منتجاتنا' }) },
      description: {
        type: BilingualSchema,
        default: () => ({
          en: 'Explore our range of medical equipment and healthcare solutions. Contact our team to request a quote tailored to your requirements.',
          ar: 'استكشف مجموعتنا من المعدات الطبية والحلول الصحية. تواصل مع فريقنا لطلب عرض أسعار مصمم خصيصاً لاحتياجاتك.',
        }),
      },
      products: { type: [ShopProductSchema], default: [] },
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ICmsShop>('CmsShop', CmsShopSchema);

