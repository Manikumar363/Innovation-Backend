import { Request, Response, NextFunction } from 'express';
import { CmsKeyFigures, IKeyFigureItem } from '../models/CmsKeyFigures';
import { CmsHome } from '../models/CmsHome';

export const defaultKeyFiguresData = {
  tagline: {
    en: 'KEY FIGURES',
    ar: 'أرقام رئيسية',
  },
  title: {
    en: 'Key Figures',
    ar: 'الأرقام الرئيسية',
  },
  description: {
    en: 'Measurable milestones across healthcare, infrastructure, and global supply partnerships.',
    ar: 'إنجازات ملموسة عبر قطاعات الرعاية الصحية والبنية التحتية وشراكات التوريد العالمية.',
  },
  figures: [
    {
      id: 'kf-1',
      figure: 13,
      label: {
        en: 'Business sectors',
        ar: 'قطاعات أعمال',
      },
    },
    {
      id: 'kf-2',
      figure: 149,
      label: {
        en: 'Global equipment suppliers (FDA / CE / ISO)',
        ar: 'موردو المعدات العالميون (FDA / CE / ISO)',
      },
    },
    {
      id: 'kf-3',
      figure: 37,
      label: {
        en: 'Buildings delivered in Baghdad and the governorates',
        ar: 'مبانٍ تم تسليمها في بغداد والمحافظات',
      },
    },
    {
      id: 'kf-4',
      figure: 10,
      label: {
        en: 'Hospitals fully equipped (7 × 100-bed and 3 × 600-bed)',
        ar: 'مستشفيات مجهزة بالكامل (7 × 100 سرير و 3 × 600 سرير)',
      },
    },
  ],
  isActive: true,
};

export const normalizeKeyFiguresPayload = (raw: any) => {
  const figures: IKeyFigureItem[] = Array.isArray(raw?.figures)
    ? raw.figures.map((item: any, idx: number) => {
        const parsedFigure = Number(item?.figure);
        return {
          id: item?.id || `kf-${idx + 1}`,
          figure: Number.isFinite(parsedFigure) ? parsedFigure : 0,
          label: {
            en: typeof item?.label === 'string' ? item.label : item?.label?.en || '',
            ar: typeof item?.label === 'string' ? '' : item?.label?.ar || '',
          },
        };
      })
    : defaultKeyFiguresData.figures;

  return {
    tagline: {
      en: raw?.tagline?.en ?? defaultKeyFiguresData.tagline.en,
      ar: raw?.tagline?.ar ?? defaultKeyFiguresData.tagline.ar,
    },
    title: {
      en: raw?.title?.en ?? defaultKeyFiguresData.title.en,
      ar: raw?.title?.ar ?? defaultKeyFiguresData.title.ar,
    },
    description: {
      en: raw?.description?.en ?? defaultKeyFiguresData.description.en,
      ar: raw?.description?.ar ?? defaultKeyFiguresData.description.ar,
    },
    figures,
    isActive: raw?.isActive !== undefined ? Boolean(raw.isActive) : true,
  };
};

const syncHomeKeyFigures = async (keyFiguresDoc: {
  tagline: { en: string; ar: string };
  title: { en: string; ar: string };
  description?: { en: string; ar: string };
  figures: IKeyFigureItem[];
  isActive?: boolean;
}) => {
  await CmsHome.findOneAndUpdate(
    {},
    {
      $set: {
        keyFiguresSection: {
          tagline: keyFiguresDoc.tagline,
          title: keyFiguresDoc.title,
          description: keyFiguresDoc.description || defaultKeyFiguresData.description,
          figures: keyFiguresDoc.figures,
          isActive: keyFiguresDoc.isActive !== false,
        },
      },
    }
  ).catch(() => {});
};

export const getCmsKeyFigures = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    let keyFiguresData = await CmsKeyFigures.findOne().lean();

    if (!keyFiguresData) {
      const homeData = await CmsHome.findOne().lean();
      if (homeData && (homeData as any).keyFiguresSection?.figures?.length) {
        keyFiguresData = await CmsKeyFigures.create({
          ...defaultKeyFiguresData,
          ...(homeData as any).keyFiguresSection,
        });
      } else {
        keyFiguresData = await CmsKeyFigures.create(defaultKeyFiguresData);
      }
    }

    res.status(200).json({
      success: true,
      data: keyFiguresData,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCmsKeyFigures = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const normalized = normalizeKeyFiguresPayload(req.body);

    const updated = await CmsKeyFigures.findOneAndUpdate(
      {},
      { $set: normalized },
      { new: true, upsert: true, runValidators: true }
    );

    await syncHomeKeyFigures(updated);

    res.status(200).json({
      success: true,
      message: 'Key Figures section updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const addKeyFigureItem = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const parsedFigure = Number(req.body?.figure);
    const newItem: IKeyFigureItem = {
      id: req.body?.id || `kf-${Date.now()}`,
      figure: Number.isFinite(parsedFigure) ? parsedFigure : 0,
      label: {
        en: typeof req.body?.label === 'string' ? req.body.label : req.body?.label?.en || '',
        ar: typeof req.body?.label === 'string' ? '' : req.body?.label?.ar || '',
      },
    };

    let doc = await CmsKeyFigures.findOne();
    if (!doc) {
      doc = await CmsKeyFigures.create(defaultKeyFiguresData);
    }

    doc.figures.push(newItem);
    await doc.save();
    await syncHomeKeyFigures(doc);

    res.status(201).json({
      success: true,
      message: 'Key figure added successfully',
      data: doc,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteKeyFigureItem = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { id } = req.params;
    const doc = await CmsKeyFigures.findOne();

    if (!doc) {
      res.status(404).json({ success: false, message: 'Key figures document not found' });
      return;
    }

    doc.figures = doc.figures.filter((item) => item.id !== id);
    await doc.save();
    await syncHomeKeyFigures(doc);

    res.status(200).json({
      success: true,
      message: 'Key figure deleted successfully',
      data: doc,
    });
  } catch (error) {
    next(error);
  }
};
