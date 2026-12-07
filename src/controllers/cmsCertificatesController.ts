import { Request, Response, NextFunction } from 'express';
import { CmsCertificates, ICertificateItem } from '../models/CmsCertificates';

export const defaultCertificatesData = {
  tagline: {
    en: 'ACCREDITATIONS & CERTIFICATIONS',
    ar: 'الاعتمادات والشهادات',
  },
  title: {
    en: 'Our Certificates',
    ar: 'شهاداتنا',
  },
  description: {
    en: 'International quality management certifications and regulatory accreditations.',
    ar: 'شهادات إدارة الجودة الدولية والاعتمادات التنظيمية.',
  },
  certificates: [
    {
      id: 'cert-1',
      certificate: {
        en: 'ISO 9001:2015 Quality Management Systems',
        ar: 'شهادة ISO 9001:2015 لأنظمة إدارة الجودة',
      },
      holder: {
        en: 'Projects Innovator Company Ltd.',
        ar: 'شركة مبتكر المشاريع المحدودة',
      },
      number: 'QMS 4232-25',
      scope: {
        en: 'General trade; trade in medical and laboratory equipment and supplies; commercial agencies; industrial, agricultural and real estate investments; general contracting; hospital management and administrative services (IAF Code 35)',
        ar: 'التجارة العامة؛ تجارة الأجهزة والمستلزمات الطبية والمختبرية؛ الوكالات التجارية؛ الاستثمارات الصناعية والزراعية والعقارية؛ المقاولات العامة؛ إدارة المستشفيات والخدمات الإدارية (IAF Code 35)',
      },
      issued: {
        en: '7 Dec 2025',
        ar: '7 ديسمبر 2025',
      },
      expires: {
        en: '6 Dec 2028',
        ar: '6 ديسمبر 2028',
      },
      imageUrl: '',
      pdfUrl: '',
      order: 1,
      isActive: true,
    },
  ],
  isActive: true,
};

const toBilingual = (val: unknown, fallbackEn = '', fallbackAr = '') => {
  if (typeof val === 'string') {
    return { en: val, ar: fallbackAr };
  }
  if (val && typeof val === 'object') {
    const obj = val as Record<string, unknown>;
    return {
      en: typeof obj.en === 'string' ? obj.en : fallbackEn,
      ar: typeof obj.ar === 'string' ? obj.ar : fallbackAr,
    };
  }
  return { en: fallbackEn, ar: fallbackAr };
};

const normalizeCertificateItem = (raw: any, index = 0): ICertificateItem => ({
  id: raw?.id || `cert-${Date.now()}-${index + 1}`,
  certificate: toBilingual(raw?.certificate, ''),
  holder: toBilingual(raw?.holder, ''),
  number: String(raw?.number ?? ''),
  scope: toBilingual(raw?.scope, ''),
  issued: toBilingual(raw?.issued, ''),
  expires: toBilingual(raw?.expires, ''),
  imageUrl: String(raw?.imageUrl ?? raw?.image ?? ''),
  pdfUrl: String(raw?.pdfUrl ?? raw?.pdf ?? ''),
  order: typeof raw?.order === 'number' ? raw.order : index + 1,
  isActive: raw?.isActive !== false,
});

const needsLegacyCertificateRepair = (items: any[]): boolean =>
  items.some(
    (c) =>
      typeof c?.certificate !== 'object' ||
      c?.certificate === null ||
      typeof c?.holder !== 'object' ||
      c?.holder === null ||
      typeof c?.scope !== 'object' ||
      c?.scope === null ||
      typeof c?.issued !== 'object' ||
      c?.issued === null ||
      typeof c?.expires !== 'object' ||
      c?.expires === null
  );

export const getCertificates = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    let doc: any = await CmsCertificates.findOne().lean();

    if (!doc) {
      const created = await CmsCertificates.create(defaultCertificatesData);
      doc = created.toObject();
    }

    const rawCertificates = Array.isArray(doc.certificates) ? doc.certificates : [];
    const certificates = rawCertificates.map((c: any, idx: number) =>
      normalizeCertificateItem(c, idx)
    );

    if (doc._id && needsLegacyCertificateRepair(rawCertificates)) {
      await CmsCertificates.updateOne(
        { _id: doc._id },
        { $set: { certificates } }
      );
    }

    res.status(200).json({
      success: true,
      count: certificates.length,
      data: {
        ...doc,
        certificates,
      },
      certificates,
    });
  } catch (error) {
    next(error);
  }
};

export const getCertificateById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    let doc = await CmsCertificates.findOne().lean();
    if (!doc) {
      doc = await CmsCertificates.create(defaultCertificatesData);
    }

    const found = (doc.certificates || []).find((c) => c.id === id);
    if (!found) {
      res.status(404).json({
        success: false,
        message: 'Certificate not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: normalizeCertificateItem(found),
    });
  } catch (error) {
    next(error);
  }
};

export const updateCertificates = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const payload = req.body || {};
    const updatePayload: Record<string, unknown> = {
      tagline: toBilingual(
        payload.tagline,
        defaultCertificatesData.tagline.en,
        defaultCertificatesData.tagline.ar
      ),
      title: toBilingual(
        payload.title,
        defaultCertificatesData.title.en,
        defaultCertificatesData.title.ar
      ),
      description: toBilingual(
        payload.description,
        defaultCertificatesData.description.en,
        defaultCertificatesData.description.ar
      ),
      isActive: payload.isActive !== undefined ? Boolean(payload.isActive) : true,
    };

    if (Array.isArray(payload.certificates)) {
      updatePayload.certificates = payload.certificates.map((c: any, idx: number) =>
        normalizeCertificateItem(c, idx)
      );
    }

    const updated = await CmsCertificates.findOneAndUpdate(
      {},
      { $set: updatePayload },
      { new: true, upsert: true, runValidators: true }
    ).lean();

    const certificates = Array.isArray(updated?.certificates)
      ? updated.certificates.map((c: any, idx: number) => normalizeCertificateItem(c, idx))
      : [];

    res.status(200).json({
      success: true,
      message: 'Certificates section updated successfully',
      count: certificates.length,
      data: updated ? { ...updated, certificates } : updated,
      certificates,
    });
  } catch (error) {
    next(error);
  }
};

export const addCertificateItem = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    let doc: any = await CmsCertificates.findOne().lean();
    if (!doc) {
      const created = await CmsCertificates.create(defaultCertificatesData);
      doc = created.toObject();
    }

    const existingList = (Array.isArray(doc.certificates) ? doc.certificates : []).map(
      (c: any, idx: number) => normalizeCertificateItem(c, idx)
    );
    const newItem = normalizeCertificateItem(req.body, existingList.length);
    if (!newItem.certificate.en.trim() && !newItem.certificate.ar.trim()) {
      res.status(400).json({
        success: false,
        message: 'Certificate title is required',
      });
      return;
    }

    const nextCertificates = [...existingList, newItem];
    const updated = await CmsCertificates.findOneAndUpdate(
      { _id: doc._id },
      { $set: { certificates: nextCertificates } },
      { new: true, runValidators: true }
    ).lean();

    res.status(201).json({
      success: true,
      message: 'Certificate added successfully',
      item: newItem,
      count: nextCertificates.length,
      data: updated ? { ...updated, certificates: nextCertificates } : updated,
      certificates: nextCertificates,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCertificateItem = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const doc: any = await CmsCertificates.findOne().lean();

    if (!doc) {
      res.status(404).json({ success: false, message: 'Certificates document not found' });
      return;
    }

    const normalizedList: ICertificateItem[] = (
      Array.isArray(doc.certificates) ? doc.certificates : []
    ).map((c: any, i: number) => normalizeCertificateItem(c, i));

    const idx = normalizedList.findIndex((c) => c.id === id);
    if (idx === -1) {
      res.status(404).json({ success: false, message: 'Certificate not found' });
      return;
    }

    const existing = normalizedList[idx];
    const body = req.body || {};
    const updatedItem = normalizeCertificateItem(
      {
        ...existing,
        ...body,
        certificate: body.certificate !== undefined
          ? toBilingual(body.certificate, existing.certificate.en, existing.certificate.ar)
          : existing.certificate,
        holder: body.holder !== undefined
          ? toBilingual(body.holder, existing.holder.en, existing.holder.ar)
          : existing.holder,
        scope: body.scope !== undefined
          ? toBilingual(body.scope, existing.scope.en, existing.scope.ar)
          : existing.scope,
        issued: body.issued !== undefined
          ? toBilingual(body.issued, existing.issued.en, existing.issued.ar)
          : existing.issued,
        expires: body.expires !== undefined
          ? toBilingual(body.expires, existing.expires.en, existing.expires.ar)
          : existing.expires,
        id: existing.id,
      },
      idx
    );

    normalizedList[idx] = updatedItem;

    const updated = await CmsCertificates.findOneAndUpdate(
      { _id: doc._id },
      { $set: { certificates: normalizedList } },
      { new: true, runValidators: true }
    ).lean();

    res.status(200).json({
      success: true,
      message: 'Certificate updated successfully',
      item: updatedItem,
      count: normalizedList.length,
      data: updated ? { ...updated, certificates: normalizedList } : updated,
      certificates: normalizedList,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCertificateItem = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;

    const doc = await CmsCertificates.findOneAndUpdate(
      {},
      { $pull: { certificates: { id } } },
      { new: true }
    ).lean();

    if (!doc) {
      res.status(404).json({ success: false, message: 'Certificates document not found' });
      return;
    }

    const certificates = Array.isArray(doc.certificates)
      ? doc.certificates.map((c: any, idx: number) => normalizeCertificateItem(c, idx))
      : [];

    res.status(200).json({
      success: true,
      message: 'Certificate deleted successfully',
      count: certificates.length,
      data: { ...doc, certificates },
      certificates,
    });
  } catch (error) {
    next(error);
  }
};
