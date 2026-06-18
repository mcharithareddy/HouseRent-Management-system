import express from 'express';
import {
  createBooking,
  getUserBookings,
  getOwnerBookings,
  updateBookingStatus,
  cancelBooking,
} from '../controllers/bookingController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Create booking (Protected)
router.post('/', protect, createBooking);

// Role specific listing views (before parameter matches)
router.get('/my-bookings', protect, getUserBookings);
router.get('/received', protect, getOwnerBookings);

// Booking modification operations
router.patch('/:id/status', protect, updateBookingStatus);
router.patch('/:id/cancel', protect, cancelBooking);

export default router;
