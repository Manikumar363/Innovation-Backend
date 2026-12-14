import { Router } from 'express';
import {
  uploadFile,
  uploadPublicFile,
  deleteUploadedFile,
  uploadProtectedFile,
  serveProtectedFile,
  deleteProtectedFile,
} from '../controllers/uploadController';
import {
  publicFileUpload,
  protectedDocumentUpload,
  handleUploadErrors,
} from '../middleware/uploadMiddleware';
import { authenticateUser, requireAdmin } from '../middleware/authMiddleware';

const router = Router();

// Single public file upload (images or public PDFs organized by module folder)
router.post('/public', publicFileUpload.single('file'), uploadPublicFile);

// Multi-file public upload
router.post('/file', publicFileUpload.array('files', 20), uploadFile);

// General upload endpoint handling either single 'file' or multiple 'files'
router.post('/', publicFileUpload.any(), (req, res) => {
  const files = (req.files as Express.Multer.File[]) || (req.file ? [req.file] : []);
  if (files.length === 1) {
    req.file = files[0];
    return uploadPublicFile(req, res);
  }
  return uploadFile(req, res);
});

// Delete a locally uploaded public file (supports replacement / cleanup)
router.delete(['/file', '/'], deleteUploadedFile);

// Confidential / protected document storage (not statically exposed)
router.post(
  '/protected',
  authenticateUser,
  protectedDocumentUpload.single('file'),
  uploadProtectedFile
);
router.get('/protected/*filePath', authenticateUser, serveProtectedFile);
router.delete('/protected', authenticateUser, requireAdmin, deleteProtectedFile);

// Multer validation & size limit error handler
router.use(handleUploadErrors);

export default router;
