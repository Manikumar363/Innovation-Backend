import { Request, Response } from 'express';
import QuoteRequest, { QuoteStatus } from '../models/QuoteRequest';
import CmsShop from '../models/CmsShop';

const extractProductText = (val: unknown): string => {
  if (typeof val === 'string') return val.trim();
  if (val && typeof val === 'object') {
    const obj = val as Record<string, unknown>;
    return (
      extractProductText(obj.en) ||
      extractProductText(obj.name) ||
      extractProductText(obj.title) ||
      extractProductText(obj.label) ||
      extractProductText(obj.ar)
    );
  }
  return '';
};

const parseExplicitPharmaFlag = (val: unknown): boolean | undefined => {
  if (val === undefined || val === null || val === '') return undefined;
  if (typeof val === 'boolean') return val;
  if (typeof val === 'number') return val !== 0;
  if (typeof val === 'string') {
    const norm = val.trim().toLowerCase();
    if (norm === 'true' || norm === '1' || norm === 'yes') return true;
    if (norm === 'false' || norm === '0' || norm === 'no') return false;
  }
  return undefined;
};

const isMeaningfulPharmaValue = (val: unknown): boolean => {
  const s = String(val || '').trim();
  return Boolean(s && !/^(n\/?a|none|null|-+)$/i.test(s));
};

const isPharmaShopProduct = (p: any): boolean => {
  if (p?.isPharmaceutical !== undefined && p?.isPharmaceutical !== null) {
    return Boolean(p.isPharmaceutical);
  }
  return Boolean(
    isMeaningfulPharmaValue(p?.mohRegistrationNo) ||
      isMeaningfulPharmaValue(p?.genericName) ||
      isMeaningfulPharmaValue(p?.dosageFormStrength) ||
      (Array.isArray(p?.categories) && p.categories.some((c: string) => /pharma/i.test(c)))
  );
};

const findMatchingShopProduct = (products: any[], productId: string, productName: string) => {
  const idLower = productId.trim().toLowerCase();
  const nameLower = productName.trim().toLowerCase();

  return products.find((p) => {
    const pIds = [p?.id, p?._id, p?.slug]
      .filter(Boolean)
      .map((v) => String(v).trim().toLowerCase());
    const pNames = [p?.name?.en, p?.name?.ar]
      .filter(Boolean)
      .map((v) => String(v).trim().toLowerCase());

    if (idLower && pIds.includes(idLower)) return true;
    if (nameLower && pNames.includes(nameLower)) return true;
    return false;
  });
};

const hydrateQuoteProductNames = async <T extends Record<string, any>>(quotes: T[]): Promise<T[]> => {
  const needsLookup = quotes.some(
    (q) =>
      q?.productId &&
      (!q?.productName || String(q.productName).trim().toLowerCase() === 'general inquiry')
  );
  if (!needsLookup) return quotes;

  const shopDoc = await CmsShop.findOne().lean().catch(() => null);
  const products = shopDoc?.headerSection?.products || [];
  if (products.length === 0) return quotes;

  return quotes.map((q) => {
    const currentName = String(q?.productName || '').trim();
    if (currentName && currentName.toLowerCase() !== 'general inquiry') {
      return q;
    }
    const matched = findMatchingShopProduct(products, String(q?.productId || ''), '');
    if (!matched) return q;

    const resolvedName = extractProductText(matched.name);
    if (!resolvedName) return q;

    const plain = typeof q.toObject === 'function' ? q.toObject() : { ...q };
    return {
      ...plain,
      productName: resolvedName,
    };
  });
};

/**
 * @desc    Submit a new quote request (Public endpoint for end-users)
 * @route   POST /api/quotes
 * @access  Public
 */
export const createQuoteRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      productName,
      product_name,
      productTitle,
      itemName,
      serviceName,
      product,
      productId,
      product_id,
      productSlug,
      slug,
      fullName,
      institution,
      companyName,
      companyOrInstitution,
      jobTitle,
      businessEmail,
      email,
      phoneNumber,
      phone,
      city,
      quantity,
      message,
      additionalRequirements,
      licenceNumber,
      licenseNumber,
      isPharmaceutical,
      source,
    } = req.body;

    const rawProductName =
      extractProductText(productName) ||
      extractProductText(product_name) ||
      extractProductText(productTitle) ||
      extractProductText(itemName) ||
      extractProductText(serviceName) ||
      extractProductText(product);

    const rawProductId = String(
      productId ||
        product_id ||
        productSlug ||
        slug ||
        (product && typeof product === 'object' ? product.id || product._id || product.slug : '') ||
        ''
    ).trim();

    const resolvedInstitution = String(
      institution || companyName || companyOrInstitution || ''
    ).trim();
    const resolvedEmail = String(businessEmail || email || '').trim().toLowerCase();
    const resolvedPhone = String(phoneNumber || phone || '').trim();
    const resolvedMessage = String(message ?? additionalRequirements ?? '').trim();
    const resolvedLicence = String(licenceNumber ?? licenseNumber ?? '').trim();
    const resolvedJobTitle = String(jobTitle || '').trim();
    const resolvedCity = String(city || '').trim();

    // Validation
    if (!fullName || !String(fullName).trim()) {
      res.status(400).json({ success: false, message: 'Full name is required.' });
      return;
    }

    if (!resolvedInstitution) {
      res.status(400).json({ success: false, message: 'Institution / company name is required.' });
      return;
    }

    if (!resolvedEmail) {
      res.status(400).json({ success: false, message: 'Email is required.' });
      return;
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(resolvedEmail)) {
      res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
      return;
    }

    if (!resolvedPhone) {
      res.status(400).json({ success: false, message: 'Phone number is required.' });
      return;
    }

    const parsedQty = Number(quantity ?? 1);
    if (isNaN(parsedQty) || parsedQty < 1) {
      res.status(400).json({ success: false, message: 'Required quantity must be at least 1.' });
      return;
    }

    // Resolve Shop product details & pharmaceutical requirement
    let resolvedProductName = rawProductName;
    let resolvedProductId = rawProductId;
    const explicitPharma = parseExplicitPharmaFlag(isPharmaceutical);
    let requiresPharmaLicence = explicitPharma === true;

    if (rawProductId || rawProductName) {
      const shopDoc = await CmsShop.findOne().lean().catch(() => null);
      const products = shopDoc?.headerSection?.products || [];
      const matched = findMatchingShopProduct(products, rawProductId, rawProductName);

      if (matched) {
        const matchedName = extractProductText(matched.name);
        if (
          matchedName &&
          (!resolvedProductName || resolvedProductName.toLowerCase() === 'general inquiry')
        ) {
          resolvedProductName = matchedName;
        }
        if (!resolvedProductId) {
          resolvedProductId = String(matched.id || matched.slug || '').trim();
        }
        if (explicitPharma === undefined && isPharmaShopProduct(matched)) {
          requiresPharmaLicence = true;
        }
      }
    }

    if (requiresPharmaLicence && !resolvedLicence) {
      res.status(400).json({
        success: false,
        message: 'Licence number is required for pharmaceutical products.',
      });
      return;
    }

    const userId = (req as any).user?._id || req.body.userId || null;

    const newQuote = await QuoteRequest.create({
      userId: userId || undefined,
      productName: resolvedProductName || 'General Inquiry',
      productId: resolvedProductId,
      fullName: String(fullName).trim(),
      institution: resolvedInstitution,
      companyName: resolvedInstitution,
      jobTitle: resolvedJobTitle,
      businessEmail: resolvedEmail,
      email: resolvedEmail,
      phoneNumber: resolvedPhone,
      phone: resolvedPhone,
      city: resolvedCity,
      quantity: parsedQty,
      message: resolvedMessage,
      additionalRequirements: resolvedMessage,
      licenceNumber: resolvedLicence,
      isPharmaceutical: requiresPharmaLicence,
      status: 'pending',
      source: source?.trim() || 'website',
    });

    res.status(200).json({
      success: true,
      message: 'Quote request submitted successfully. Our team will get in touch with you shortly.',
      data: newQuote,
    });
  } catch (error: any) {
    console.error('Error creating quote request:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while submitting quote request.',
      error: error.message || error,
    });
  }
};

/**
 * @desc    Get all quote requests (with optional search, status filtering, and stats)
 * @route   GET /api/quotes
 * @access  Admin / Public
 */
export const getAllQuoteRequests = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status, search, limit, page } = req.query;

    const filter: Record<string, any> = {};

    // Filter by status if provided and not 'all'
    if (status && status !== 'all' && typeof status === 'string') {
      filter.status = status;
    }

    // Search query across name, company, email, phone, product
    if (search && typeof search === 'string' && search.trim()) {
      const searchRegex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { fullName: searchRegex },
        { institution: searchRegex },
        { companyName: searchRegex },
        { jobTitle: searchRegex },
        { businessEmail: searchRegex },
        { email: searchRegex },
        { phoneNumber: searchRegex },
        { phone: searchRegex },
        { city: searchRegex },
        { licenceNumber: searchRegex },
        { productName: searchRegex },
      ];
    }

    // Sorting: newest first
    let query = QuoteRequest.find(filter).sort({ createdAt: -1 });

    if (limit && !isNaN(Number(limit))) {
      const pageNum = page && !isNaN(Number(page)) ? Number(page) : 1;
      const limitNum = Number(limit);
      query = query.skip((pageNum - 1) * limitNum).limit(limitNum);
    }

    const quotes = await hydrateQuoteProductNames(await query.exec());
    const totalCount = await QuoteRequest.countDocuments(filter);

    // Get aggregated stats counts
    const [pendingCount, inReviewCount, contactedCount, completedCount, cancelledCount, allCount] =
      await Promise.all([
        QuoteRequest.countDocuments({ status: 'pending' }),
        QuoteRequest.countDocuments({ status: 'in_review' }),
        QuoteRequest.countDocuments({ status: 'contacted' }),
        QuoteRequest.countDocuments({ status: 'completed' }),
        QuoteRequest.countDocuments({ status: 'cancelled' }),
        QuoteRequest.countDocuments({}),
      ]);

    res.json({
      success: true,
      count: quotes.length,
      total: totalCount,
      stats: {
        all: allCount,
        pending: pendingCount,
        in_review: inReviewCount,
        contacted: contactedCount,
        completed: completedCount,
        cancelled: cancelledCount,
      },
      data: quotes,
    });
  } catch (error: any) {
    console.error('Error fetching quote requests:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch quote requests.',
      error: error.message || error,
    });
  }
};

/**
 * @desc    Get a single quote request by ID
 * @route   GET /api/quotes/:id
 * @access  Admin
 */
export const getQuoteRequestById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const quote = await QuoteRequest.findById(id);

    if (!quote) {
      res.status(404).json({ success: false, message: 'Quote request not found.' });
      return;
    }

    const [hydratedQuote] = await hydrateQuoteProductNames([quote]);
    res.json({ success: true, data: hydratedQuote });
  } catch (error: any) {
    console.error('Error fetching quote request by ID:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch quote request details.',
      error: error.message || error,
    });
  }
};

/**
 * @desc    Update a quote request's status or admin notes
 * @route   PATCH /api/quotes/:id/status
 * @access  Admin
 */
export const updateQuoteRequestStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status, adminNotes } = req.body;

    const validStatuses: QuoteStatus[] = ['pending', 'in_review', 'contacted', 'completed', 'cancelled'];

    const updateData: Record<string, any> = {};

    if (status) {
      if (!validStatuses.includes(status)) {
        res.status(400).json({
          success: false,
          message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
        });
        return;
      }
      updateData.status = status;
    }

    if (adminNotes !== undefined) {
      updateData.adminNotes = adminNotes;
    }

    const updatedQuote = await QuoteRequest.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedQuote) {
      res.status(404).json({ success: false, message: 'Quote request not found.' });
      return;
    }

    res.json({
      success: true,
      message: 'Quote request updated successfully.',
      data: updatedQuote,
    });
  } catch (error: any) {
    console.error('Error updating quote request status:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update quote request.',
      error: error.message || error,
    });
  }
};

/**
 * @desc    Delete a quote request
 * @route   DELETE /api/quotes/:id
 * @access  Admin
 */
export const deleteQuoteRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deletedQuote = await QuoteRequest.findByIdAndDelete(id);

    if (!deletedQuote) {
      res.status(404).json({ success: false, message: 'Quote request not found.' });
      return;
    }

    res.json({
      success: true,
      message: 'Quote request deleted successfully.',
      data: { id },
    });
  } catch (error: any) {
    console.error('Error deleting quote request:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete quote request.',
      error: error.message || error,
    });
  }
};

