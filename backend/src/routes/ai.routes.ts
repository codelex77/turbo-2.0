import { Router } from 'express';
import { generateImage, analyzeDocument } from '../controllers/ai.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.post('/generate-image', authenticate, generateImage);
router.post('/analyze-document', authenticate, analyzeDocument);

export default router;
