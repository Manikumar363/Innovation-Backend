import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import healthRouter from './routes/health';
import { UPLOAD_DIR, ensureStorageDirectories } from './config/storage';
import cmsRouter from './routes/cmsRoutes';
import uploadRouter from './routes/uploadRoutes';
import quoteRouter from './routes/quoteRoutes';
import enquiryRouter from './routes/enquiryRoutes';
import userAuthRouter from './routes/userAuthRoutes';
import {
  getCmsBrands,
  updateCmsBrands,
  addBrandItem,
  deleteBrandItem,
} from './controllers/cmsBrandController';
import {
  getCmsCtaBanner,
  updateCmsCtaBanner,
} from './controllers/cmsCtaBannerController';
import {
  getCmsKeyFigures,
  updateCmsKeyFigures,
  addKeyFigureItem,
  deleteKeyFigureItem,
} from './controllers/cmsKeyFiguresController';
import {
  getCertificates,
  getCertificateById,
  updateCertificates,
  addCertificateItem,
  updateCertificateItem,
  deleteCertificateItem,
} from './controllers/cmsCertificatesController';
import {
  getOurCompanies,
  updateOurCompanies,
  addOurCompanyItem,
  deleteOurCompanyItem,
} from './controllers/cmsOurCompaniesController';
import {
  getCmsFounder,
  updateCmsFounder,
  addFounderCompany,
  deleteFounderCompany,
  resetFounderToDefaults,
} from './controllers/cmsFounderController';
import {
  getParentCompany,
  updateParentCompany,
} from './controllers/cmsParentCompanyController';
import {
  getAllServices,
  updateServicesSection,
  getServiceBySlug,
  createServicePage,
  updateServicePage,
  deleteServicePage,
  resetDefaultServices,
} from './controllers/servicePageController';
import {
  getCmsPartners,
  updateCmsPartners,
} from './controllers/cmsPartnersController';
import {
  getCmsProjects,
  updateCmsProjects,
} from './controllers/cmsProjectsController';
import {
  getCmsShop,
  updateCmsShop,
  filterCmsShop,
  getShopDivisions,
  createShopProduct,
  updateShopProductById,
  deleteShopProductById,
  getShopProductBySlug,
} from './controllers/cmsShopController';
import {
  updateContactLocations,
} from './controllers/cmsContactController';
import { notFoundHandler, errorHandler } from './middleware/errorHandler';
import { mediaUrlMiddleware } from './middleware/mediaUrlMiddleware';

const app: Application = express();

// Trust reverse proxy headers (e.g. cPanel Apache/Nginx/Cloudflare X-Forwarded-Proto/Host)
app.set('trust proxy', 1);

// Middlewares
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(mediaUrlMiddleware);

// Initialize persistent local storage directories and serve public uploads cleanly
ensureStorageDirectories();
app.use(
  '/uploads',
  express.static(UPLOAD_DIR, {
    dotfiles: 'ignore',
    maxAge: '7d',
  })
);

// Root route
app.get('/', (_req: Request, res: Response) => {
  res.json({
    message: 'Welcome to Express & MongoDB API - Innovation Backend',
    documentation: '/api/health',
    cmsEndpoint: '/api/cms/home',
    founderEndpoint: '/api/cms/founder (or /api/founder, /founder)',
    parentCompanyEndpoint: '/api/cms/parent-company (or /api/parent-company, /parent-company)',
    brandsEndpoint: '/api/cms/brands (or /api/brands)',
    ourCompaniesEndpoint: '/api/cms/our-companies (or /api/our-companies)',
    keyFiguresEndpoint: '/api/cms/key-figures (or /api/key-figures)',
    certificatesEndpoint: '/api/certificates (or /api/cms/certificates, /certificates)',
    ctaBannerEndpoint: '/api/cms/cta-banner (or /api/banner)',
    servicesEndpoint: '/services (or /api/services, /api/cms/services/pages)',
    serviceBySlugEndpoint: '/services/:slug (or /api/services/:slug)',
    uploadEndpoint: '/api/upload/public',
    quotesEndpoint: '/api/quotes',
    enquiriesEndpoint: '/api/enquiries',
    authSignupEndpoint: '/api/auth/signup',
    authSigninEndpoint: '/api/auth/signin',
    authGoogleEndpoint: '/api/auth/google (Continue with Google Signup & Signin - /api/auth/continue-with-google)',
    authForgotPasswordEndpoint: '/api/auth/forgot-password',
    authResetPasswordEndpoint: '/api/auth/reset-password',
    authProfileEndpoint: '/api/auth/profile (Bearer token required)',
    authUserQuotesEndpoint: '/api/auth/my-quotes (Bearer token required)',
  });
});

// API Routes
app.use('/api', healthRouter);
app.use('/api/cms', cmsRouter);

// Direct Brand Logos routes (/api/brands and /api/brand-logos)
app.get(['/api/brands', '/api/brand-logos'], getCmsBrands);
app.put(['/api/brands', '/api/brand-logos'], updateCmsBrands);
app.post(['/api/brands', '/api/brand-logos'], updateCmsBrands);
app.post(['/api/brands/item', '/api/brand-logos/item'], addBrandItem);
app.delete(['/api/brands/item/:id', '/api/brand-logos/item/:id'], deleteBrandItem);

// Direct Founder Section routes (/api/founder, /founder, /api/founder-message)
app.get(['/api/founder', '/founder', '/api/founder-message', '/founder-message'], getCmsFounder);
app.put(['/api/founder', '/founder', '/api/founder-message', '/founder-message'], updateCmsFounder);
app.post(['/api/founder', '/founder', '/api/founder-message', '/founder-message'], updateCmsFounder);
app.post(['/api/founder/company', '/founder/company'], addFounderCompany);
app.delete(['/api/founder/company/:id', '/founder/company/:id'], deleteFounderCompany);
app.post(['/api/founder/reset-defaults', '/founder/reset-defaults'], resetFounderToDefaults);

// Direct Our Companies routes (/api/our-companies and /api/companies-divisions)
app.get(['/api/our-companies', '/api/companies-divisions'], getOurCompanies);
app.put(['/api/our-companies', '/api/companies-divisions'], updateOurCompanies);
app.post(['/api/our-companies', '/api/companies-divisions'], updateOurCompanies);
app.post(['/api/our-companies/item', '/api/companies-divisions/item'], addOurCompanyItem);
app.delete(['/api/our-companies/item/:id', '/api/companies-divisions/item/:id'], deleteOurCompanyItem);

// Direct CTA Banner routes (/api/cta-banner and /api/banner)
app.get(['/api/cta-banner', '/api/banner', '/api/cta'], getCmsCtaBanner);
app.put(['/api/cta-banner', '/api/banner', '/api/cta'], updateCmsCtaBanner);
app.post(['/api/cta-banner', '/api/banner', '/api/cta'], updateCmsCtaBanner);

// Direct Key Figures routes (/api/key-figures)
app.get(['/api/key-figures', '/key-figures'], getCmsKeyFigures);
app.put(['/api/key-figures', '/key-figures'], updateCmsKeyFigures);
app.post(['/api/key-figures', '/key-figures'], updateCmsKeyFigures);
app.post(['/api/key-figures/item', '/key-figures/item'], addKeyFigureItem);
app.delete(['/api/key-figures/item/:id', '/key-figures/item/:id'], deleteKeyFigureItem);

// Direct Certificates routes (/api/certificates and /certificates)
app.get(['/api/certificates', '/certificates'], getCertificates);
app.put(['/api/certificates', '/certificates'], updateCertificates);
app.post(['/api/certificates', '/certificates'], (req: Request, res: Response, next) => {
  if (req.body && Array.isArray(req.body.certificates)) {
    return updateCertificates(req, res, next);
  }
  return addCertificateItem(req, res, next);
});
app.post(['/api/certificates/item', '/certificates/item'], addCertificateItem);
app.get(['/api/certificates/:id', '/certificates/:id', '/api/certificates/item/:id'], getCertificateById);
app.put(['/api/certificates/:id', '/certificates/:id', '/api/certificates/item/:id'], updateCertificateItem);
app.delete(['/api/certificates/:id', '/certificates/:id', '/api/certificates/item/:id'], deleteCertificateItem);

// Direct Service Pages & Section routes (GET, PUT, POST /services and /api/services)
app.get(['/services', '/api/services'], getAllServices);
app.put(['/services', '/api/services'], updateServicesSection);
app.post(['/services', '/api/services'], (req: Request, res: Response) => {
  if (
    req.body &&
    (req.body.overview ||
      req.body.whyChoose ||
      (req.body.slug && !req.body.cards && !req.body.businessAreasSection && !req.body.title))
  ) {
    return createServicePage(req, res);
  }
  return updateServicesSection(req, res);
});
app.get(['/services/:slug', '/api/services/:slug'], getServiceBySlug);
app.put(['/services/:id', '/api/services/:id'], updateServicePage);
app.delete(['/services/:id', '/api/services/:id'], deleteServicePage);
app.post(['/services/reset-defaults', '/api/services/reset-defaults'], resetDefaultServices);

// Direct Partners routes (/api/partners and /partners)
app.get(['/api/partners', '/partners'], getCmsPartners);
app.put(['/api/partners', '/partners'], updateCmsPartners);
app.post(['/api/partners', '/partners'], updateCmsPartners);

// Direct Projects routes (/api/projects and /projects)
app.get(['/api/projects', '/projects'], getCmsProjects);
app.put(['/api/projects', '/projects'], updateCmsProjects);
app.post(['/api/projects', '/projects'], updateCmsProjects);

// Direct Shop routes (/api/shop and /shop)
app.get(['/api/shop', '/shop'], getCmsShop);
app.put(['/api/shop', '/shop'], updateCmsShop);
app.post(['/api/shop', '/shop'], updateCmsShop);
app.get(['/api/shop/filter', '/shop/filter'], filterCmsShop);
app.post(['/api/shop/filter', '/shop/filter'], filterCmsShop);
app.get(['/api/shop/divisions', '/shop/divisions'], getShopDivisions);
app.post(['/api/shop/products', '/shop/products'], createShopProduct);
app.get(['/api/shop/products/:idOrSlug', '/shop/products/:idOrSlug'], getShopProductBySlug);
app.put(['/api/shop/products/:idOrSlug', '/shop/products/:idOrSlug'], updateShopProductById);
app.delete(['/api/shop/products/:idOrSlug', '/shop/products/:idOrSlug'], deleteShopProductById);

// Direct Contact Locations routes (/api/contact/locations and /api/contact/addresses)
app.post(['/api/contact/locations', '/api/contact/addresses'], updateContactLocations);

// Direct Parent Company routes (/api/parent-company and /parent-company)
app.get(['/api/parent-company', '/parent-company'], getParentCompany);
app.put(['/api/parent-company', '/parent-company'], updateParentCompany);
app.post(['/api/parent-company', '/parent-company'], updateParentCompany);

app.use('/api/upload', uploadRouter);
app.use('/api/quotes', quoteRouter);
app.use('/api/quote-requests', quoteRouter); // Alias
app.use('/api/enquiries', enquiryRouter);
app.use('/api/enquiry', enquiryRouter); // Alias
app.use('/api/auth', userAuthRouter);
app.use('/api/user', userAuthRouter); // Alias

// Error Handlers
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
