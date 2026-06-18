import express from 'express';
import {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Register and login routes (Public)
router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/test', (req, res) => {
  res.json({ message: 'Auth route working' });
});

// User profile routes (Protected)
router.route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);

export default router;
