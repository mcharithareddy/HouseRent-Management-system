import express from 'express';
import {
  getAdminStats,
  getAllUsers,
  getAllProperties,
} from '../controllers/adminController.js';

import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/stats', protect, getAdminStats);

router.get('/users', protect, getAllUsers);

router.get('/properties', protect, getAllProperties);

export default router;