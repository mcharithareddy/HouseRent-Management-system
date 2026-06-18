import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Property',
      required: true,
    },
    bookingDate: {
      type: Date,
      required: [true, 'Please add a booking date'],
      validate: {
        validator: function (value) {
          // Booking date must be today or in the future
          return value >= new Date(new Date().setHours(0, 0, 0, 0));
        },
        message: 'Booking date cannot be in the past',
      },
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'cancelled'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;
