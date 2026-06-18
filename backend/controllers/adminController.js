import User from '../models/User.js';
import Property from '../models/Property.js';
import Booking from '../models/Booking.js';

export const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalProperties = await Property.countDocuments();

    const totalBookings = await Booking.countDocuments();

    const rentedProperties = await Property.countDocuments({
      status: 'rented',
    });

    res.json({
      totalUsers,
      totalProperties,
      totalBookings,
      rentedProperties,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');

    res.json(users);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getAllProperties = async (req, res) => {
  try {
    const properties = await Property.find()
      .populate('owner', 'name email');

    res.json(properties);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};