import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const [location, setLocation] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [type, setType] = useState('');
  const [sort, setSort] = useState('');

  // 🔥 CLEAN PARAMS FUNCTION
  const buildParams = () => {
    const params = {};

    if (location) params.location = location;
    if (minPrice) params.minPrice = minPrice;
    if (maxPrice) params.maxPrice = maxPrice;
    if (type) params.type = type;
    if (sort) params.sort = sort;

    return params;
  };

 const fetchProperties = async () => {
  try {
    setLoading(true);

    const res = await axios.get(
      'http://localhost:5000/api/properties',
      {
        params: buildParams(),
      }
    );

    console.log("Response:", res.data);

    setProperties(res.data.properties || []);
  } catch (error) {
    console.error(error);
    setProperties([]);
  } finally {
    setLoading(false);
  }
};

  // 🔥 AUTO FETCH ON FILTER CHANGE (IMPORTANT)
  useEffect(() => {
    fetchProperties();
  }, [location, minPrice, maxPrice, type, sort]);
console.log(properties);
  return (
    <div className="container mt-4">
      <h2 className="mb-4">Available Properties</h2>

      {/* FILTER BAR */}
      <div className="row g-2 mb-4">

        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search by location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Min Price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </div>

        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Max Price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>

        <div className="col-md-2">
          <select
            className="form-select"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">All Types</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Room">Room</option>
          </select>
        </div>

        <div className="col-md-2">
          <select
            className="form-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort By</option>
            <option value="priceAsc">Price: Low to High</option>
            <option value="priceDesc">Price: High to Low</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
      </div>

      {/* RESULTS */}
      <div className="row">
        {loading ? (
          <p className="text-muted">Loading properties...</p>
        ) : properties.length === 0 ? (
          <p className="text-muted">No properties found.</p>
        ) : (
          properties.map((property) => (
            <div key={property._id} className="col-md-4 mb-3">
  <Link
    to={`/property/${property._id}`}
    style={{ textDecoration: 'none', color: 'inherit' }}
  >
              <div className="card property-card p-3">

                <img
                  src={property.image}
                  alt={property.title}
                  style={{
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                  }}
                />

                <h5 className="mt-2">{property.title}</h5>
                <p>{property.location}</p>
                <p className="property-price">
  ₹ {property.price}
</p>
                <p>Type: {property.type}</p>

              </div>
              </Link>
            </div>
            
          ))
        )}
      </div>
    </div>
  );
};

export default Properties;