import { Request, Response, NextFunction } from 'express';
import { CmsBrand, IBilingualText, IBrandItem } from '../models/CmsBrand';
import { CmsHome } from '../models/CmsHome';

const toBilingualBrandName = (
  val: unknown,
  fallback: IBilingualText = { en: '', ar: '' }
): IBilingualText => {
  if (val && typeof val === 'object') {
    const obj = val as Partial<IBilingualText>;
    return {
      en: typeof obj.en === 'string' ? obj.en : fallback.en,
      ar: typeof obj.ar === 'string' ? obj.ar : fallback.ar,
    };
  }
  if (typeof val === 'string') {
    return /[\u0600-\u06FF]/.test(val)
      ? { en: '', ar: val }
      : { en: val, ar: '' };
  }
  return { ...fallback };
};

const normalizeBrandItem = (brand: any, index: number): IBrandItem => ({
  id: brand?.id || `brand-${index + 1}`,
  name: toBilingualBrandName(brand?.name),
  logoUrl: typeof brand?.logoUrl === 'string' ? brand.logoUrl : '',
  websiteUrl: typeof brand?.websiteUrl === 'string' ? brand.websiteUrl : '',
  order: typeof brand?.order === 'number' ? brand.order : index + 1,
});

const normalizeBrandsDoc = (doc: any) => {
  if (!doc) return doc;
  const plain = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  return {
    ...plain,
    brands: Array.isArray(plain.brands)
      ? plain.brands.map((brand: any, idx: number) => normalizeBrandItem(brand, idx))
      : [],
  };
};

export const defaultCmsBrandData = {
  tagline: {
    en: 'TRUSTED BRANDS & PARTNERS',
    ar: 'العلامات التجارية الموثوقة والشركاء',
  },
  title: {
    en: 'Trusted Brands & Partners',
    ar: 'العلامات التجارية والشركاء الموثوقون',
  },
  description: {
    en: 'Partner and investor logos displayed in the trusted brands slider',
    ar: 'شعارات الشركاء والمستثمرين المعروضة في شريط العلامات التجارية الموثوقة',
  },
  brands: [
    {
      id: 'brand-1',
      name: { en: 'Aramco Ventures', ar: 'أرامكو فنتشرز' },
      logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80',
      websiteUrl: 'https://aramcoventures.com',
      order: 1,
    },
    {
      id: 'brand-2',
      name: { en: 'NEOM Tech', ar: 'نيوم تك' },
      logoUrl: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=300&q=80',
      websiteUrl: 'https://neom.com',
      order: 2,
    },
    {
      id: 'brand-3',
      name: { en: 'SABIC Horizon', ar: 'سابك هورايزون' },
      logoUrl: 'https://images.unsplash.com/photo-1516876437184-593fda40c7ce?auto=format&fit=crop&w=300&q=80',
      websiteUrl: 'https://sabic.com',
      order: 3,
    },
    {
      id: 'brand-4',
      name: { en: 'Global Innovation Hub', ar: 'مركز الابتكار العالمي' },
      logoUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=300&q=80',
      websiteUrl: 'https://example.com',
      order: 4,
    },
  ],
  isActive: true,
};

export const getCmsBrands = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    let brandsDoc: any = await CmsBrand.findOne().lean();

    if (!brandsDoc) {
      // Check if legacy CmsHome had trustedBrands we can seamlessly migrate
      const homeDoc = (await CmsHome.findOne().lean()) as any;
      if (homeDoc && Array.isArray(homeDoc.trustedBrands) && homeDoc.trustedBrands.length > 0) {
        const migratedBrands = homeDoc.trustedBrands.map((b: any, idx: number) =>
          normalizeBrandItem(
            {
              id: b.id || `brand-${idx + 1}`,
              name: b.name || { en: `Brand #${idx + 1}`, ar: `علامة #${idx + 1}` },
              logoUrl: b.logoUrl || '',
              websiteUrl: b.websiteUrl || '',
              order: idx + 1,
            },
            idx
          )
        );

        brandsDoc = await CmsBrand.create({
          ...defaultCmsBrandData,
          brands: migratedBrands,
        });
      } else {
        brandsDoc = await CmsBrand.create(defaultCmsBrandData);
      }
    }

    res.status(200).json({
      success: true,
      data: normalizeBrandsDoc(brandsDoc),
    });
  } catch (error) {
    next(error);
  }
};

export const updateCmsBrands = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const payload = { ...(req.body || {}) };
    if (Array.isArray(payload.brands)) {
      payload.brands = payload.brands.map((brand: any, idx: number) => normalizeBrandItem(brand, idx));
    }

    const updated = await CmsBrand.findOneAndUpdate(
      {},
      { $set: payload },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Centralized Brand Logos updated successfully',
      data: normalizeBrandsDoc(updated),
    });
  } catch (error) {
    next(error);
  }
};

export const addBrandItem = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const newBrand: IBrandItem = {
      id: req.body.id || `brand-${Date.now()}`,
      name: toBilingualBrandName(req.body.name, { en: 'New Brand', ar: 'علامة جديدة' }),
      logoUrl: req.body.logoUrl || '',
      websiteUrl: req.body.websiteUrl || '',
      order: req.body.order || 0,
    };

    const doc = await CmsBrand.findOneAndUpdate(
      {},
      { $push: { brands: newBrand } },
      { new: true, upsert: true }
    );

    res.status(201).json({
      success: true,
      message: 'Brand added successfully',
      data: normalizeBrandsDoc(doc),
    });
  } catch (error) {
    next(error);
  }
};

export const deleteBrandItem = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;

    const doc = await CmsBrand.findOneAndUpdate(
      {},
      { $pull: { brands: { id } } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Brand removed successfully',
      data: normalizeBrandsDoc(doc),
    });
  } catch (error) {
    next(error);
  }
};

