import express from 'express';
import { validateContactInputs } from '../middleware/validator.js';
import { handleContactSubmit } from '../controllers/contactController.js';

const router = express.Router();

// POST /api/contact
router.post('/contact', validateContactInputs, handleContactSubmit);

export default router;
