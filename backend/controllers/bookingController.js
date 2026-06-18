import Booking from '../models/Booking.js';
import Property from '../models/Property.js';

// @desc    Create a booking request
// @route   POST /api/bookings
// @access  Private
export const createBooking = async (req, res, next) => {
  const { property, bookingDate } = req.body;

  try {
    const foundProperty = await Property.findById(property);

    if (!foundProperty) {
      res.status(404);
      throw new Error('Property not found');
    }

    if (foundProperty.status !== 'available') {
      res.status(400);
      throw new Error('Property is currently not available for booking');
    }

    const booking = new Booking({
      property,
      user: req.user._id,
      bookingDate: new Date(bookingDate),
      status: 'pending',
    });

    const createdBooking = await booking.save();

    res.status(201).json(createdBooking);
  } catch (error) {
    next(error);
  }
};

// @desc    Get bookings made by logged-in user
// @route   GET /api/bookings/my-bookings
// @access  Private
export const getUserBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate({
        path: 'property',
        populate: { path: 'owner', select: 'name email' }
      });
    res.json(bookings);
  } catch (error) {
    next(error);
  }
};

// @desc    Get booking requests received for owned properties
// @route   GET /api/bookings/received
// @access  Private
export const getOwnerBookings = async (req, res, next) => {
  try {
    // Find properties owned by this user
    const userProperties = await Property.find({ owner: req.user._id }).select('_id');
    const propertyIds = userProperties.map((p) => p._id);

    // Find bookings for these properties
    const bookings = await Booking.find({ property: { $in: propertyIds } })
      .populate('property')
      .populate('user', 'name email');

    res.json(bookings);
  } catch (error) {
    next(error);
  }
};

// @desc    Update booking status (Approve/Reject)
// @route   PATCH /api/bookings/:id/status
// @access  Private (Property Owner only)
export const updateBookingStatus = async (req, res, next) => {
  const { status } = req.body; // 'approved' or 'rejected'

  try {
    if (!['approved', 'rejected'].includes(status)) {
      res.status(400);
      throw new Error('Invalid status. Choose approved or rejected');
    }

    const booking = await Booking.findById(req.params.id).populate('property');

    if (!booking) {
      res.status(404);
      throw new Error('Booking not found');
    }

    // Verify ownership of the property related to this booking
    if (booking.property.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Not authorized to manage this booking request');
    }

    booking.status = status;
    
    // If booking is approved, update property status to 'rented'
    if (status === 'approved') {
      await Property.findByIdAndUpdate(booking.property._id, { status: 'rented' });
    }

    const updatedBooking = await booking.save();
    res.json(updatedBooking);
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel booking
// @route   PATCH /api/bookings/:id/cancel
// @access  Private (User who booked, Property Owner, or Admin)
export const cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('property');

    if (!booking) {
      res.status(404);
      throw new Error('Booking not found');
    }

    // Authorization check
    const isBooker = booking.user.toString() === req.user._id.toString();
    const isOwner = booking.property.owner.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isBooker && !isOwner && !isAdmin) {
      res.status(403);
      throw new Error('Not authorized to cancel this booking');
    }

    if (booking.status === 'cancelled') {
      res.status(400);
      throw new Error('Booking is already cancelled');
    }

    const previousStatus = booking.status;
    booking.status = 'cancelled';
    
    // If the booking was previously approved, make the property available again
    if (previousStatus === 'approved') {
      await Property.findByIdAndUpdate(booking.property._id, { status: 'available' });
    }

    const updatedBooking = await booking.save();
    res.json(updatedBooking);
  } catch (error) {
    next(error);
  }
};
