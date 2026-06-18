import express from 'express';
import {
  getProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  getUserProperties,
} from '../controllers/propertyController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public property browsing and listing creation (Protected)
router.route('/')
  .get(getProperties)
  .post(protect, createProperty);

// Specific lists - placed BEFORE generic '/:id' route to prevent parameter collision
router.get('/my-listings', protect, getUserProperties);

// Specific property operations
router.route('/:id')
  .get(getPropertyById)
  .put(protect, updateProperty)
  .delete(protect, deleteProperty);

export default router;
