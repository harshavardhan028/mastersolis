import express from 'express';
import { trackEvent } from '../controllers/analyticsController.js';

const router = express.Router();

router.post('/event', trackEvent);

export default router;
