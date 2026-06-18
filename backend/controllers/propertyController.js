import Property from '../models/Property.js';

// @desc    Get all properties
// @route   GET /api/properties
// @access  Public
export const getProperties = async (req, res, next) => {
  try {
    const {
      location,
      minPrice,
      maxPrice,
      type,
      sort,
    } = req.query;

    const query = {};

    // Location filter
    if (location) {
      query.location = {
        $regex: location,
        $options: 'i',
      };
    }

    // Type filter
    if (type) {
      query.type = type;
    }

    // Price filter
    if (minPrice || maxPrice) {
      query.price = {};

      if (minPrice) {
        query.price.$gte = Number(minPrice);
      }

      if (maxPrice) {
        query.price.$lte = Number(maxPrice);
      }
    }

    let propertiesQuery = Property.find(query);

    // Sorting
    if (sort === 'priceAsc') {
      propertiesQuery = propertiesQuery.sort({ price: 1 });
    }

    if (sort === 'priceDesc') {
      propertiesQuery = propertiesQuery.sort({ price: -1 });
    }

    if (sort === 'newest') {
      propertiesQuery = propertiesQuery.sort({ createdAt: -1 });
    }

    const properties = await propertiesQuery;

    res.json({
      properties,
      total: properties.length,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single property by ID
// @route   GET /api/properties/:id
// @access  Public
export const getPropertyById = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id).populate(
      'owner',
      'name email'
    );

    if (!property) {
      res.status(404);
      throw new Error('Property not found');
    }

    res.json(property);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a property listing
// @route   POST /api/properties
// @access  Private
export const createProperty = async (req, res, next) => {
  const { title, description, location, price, type, image } = req.body;

  try {
    const property = new Property({
      owner: req.user._id,
      title,
      description,
      location,
      price,
      type,
      image,
      status: 'available',
    });

    const createdProperty = await property.save();

    res.status(201).json(createdProperty);
  } catch (error) {
    next(error);
  }
};

// @desc    Update property
// @route   PUT /api/properties/:id
// @access  Private
export const updateProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      res.status(404);
      throw new Error('Property not found');
    }

    property.title = req.body.title || property.title;
    property.description = req.body.description || property.description;
    property.location = req.body.location || property.location;
    property.price = req.body.price || property.price;
    property.type = req.body.type || property.type;
    property.image = req.body.image || property.image;
    property.status = req.body.status || property.status;

    const updatedProperty = await property.save();

    res.json(updatedProperty);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete property
// @route   DELETE /api/properties/:id
// @access  Private
export const deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      res.status(404);
      throw new Error('Property not found');
    }

    await property.deleteOne();

    res.json({
      message: 'Property removed successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user's properties
// @route   GET /api/properties/my-listings
// @access  Private
export const getUserProperties = async (req, res, next) => {
  try {
    const properties = await Property.find({
      owner: req.user._id,
    });

    res.json(properties);
  } catch (error) {
    next(error);
  }
};