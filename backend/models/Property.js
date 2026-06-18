import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a property title'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    location: {
      type: String,
      required: [true, 'Please add a location (e.g., city, address)'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Please add a rental price'],
      min: [0, 'Price must be a positive number'],
    },
    type: {
      type: String,
      required: [true, 'Please specify property type (e.g., Apartment, House, Room)'],
      trim: true,
    },
    image: {
      type: String,
      required: [true, 'Please add an image URL'],
      default: '',
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['available', 'rented'],
      default: 'available',
    },
  },
  {
    timestamps: true,
  }
);

const Property = mongoose.model('Property', propertySchema);

export default Property;
