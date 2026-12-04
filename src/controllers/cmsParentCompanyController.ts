import { Request, Response } from 'express';
import { CmsParentCompany, IBilingualText } from '../models/CmsParentCompany';

const toBilingual = (
  val: unknown,
  fallback: IBilingualText = { en: '', ar: '' }
): IBilingualText => {
  if (typeof val === 'string') {
    const trimmed = val.trim();
    return { en: trimmed, ar: trimmed };
  }
  if (val && typeof val === 'object') {
    const obj = val as Record<string, unknown>;
    return {
      en: typeof obj.en === 'string' ? obj.en.trim() : fallback.en,
      ar: typeof obj.ar === 'string' ? obj.ar.trim() : fallback.ar,
    };
  }
  return { ...fallback };
};

export const defaultParentCompanyData = {
  websiteName: {
    en: 'Al Mobtaker Group',
    ar: 'مجموعة المبتكر',
  },
  logo: '',
  image: '',
  shortDescription: {
    en: 'The parent holding company overseeing specialized divisions across medical supply, pharmaceuticals, and strategic infrastructure.',
    ar: 'الشركة الأم القابضة التي تشرف على الأقسام المتخصصة في الإمدادات الطبية والمستحضرات الصيدلانية والبنية التحتية الاستراتيجية.',
  },
  isActive: true,
};

/**
 * GET /api/cms/parent-company | GET /api/parent-company
 */
export const getParentCompany = async (_req: Request, res: Response): Promise<void> => {
  try {
    let doc = await CmsParentCompany.findOne();
    if (!doc) {
      doc = await CmsParentCompany.create(defaultParentCompanyData);
    } else if (doc.image === undefined) {
      doc.image = '';
      await doc.save();
    }

    res.status(200).json({
      success: true,
      data: doc,
    });
  } catch (error) {
    console.error('Error fetching parent company CMS:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch parent company content',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

/**
 * PUT/POST /api/cms/parent-company | PUT/POST /api/parent-company
 */
export const updateParentCompany = async (req: Request, res: Response): Promise<void> => {
  try {
    const body = req.body as Record<string, unknown>;
    let doc = await CmsParentCompany.findOne();
    if (!doc) {
      doc = new CmsParentCompany(defaultParentCompanyData);
    }

    if (body.websiteName !== undefined) {
      doc.websiteName = toBilingual(body.websiteName, doc.websiteName);
    }
    if (body.logo !== undefined) {
      doc.logo = typeof body.logo === 'string' ? body.logo.trim() : '';
    }
    if (body.image !== undefined) {
      doc.image = typeof body.image === 'string' ? body.image.trim() : '';
    }
    if (body.shortDescription !== undefined) {
      doc.shortDescription = toBilingual(body.shortDescription, doc.shortDescription);
    }
    if (typeof body.isActive === 'boolean') {
      doc.isActive = body.isActive;
    }

    await doc.save();

    res.status(200).json({
      success: true,
      message: 'Parent company updated successfully',
      data: doc,
    });
  } catch (error) {
    console.error('Error updating parent company CMS:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update parent company content',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
