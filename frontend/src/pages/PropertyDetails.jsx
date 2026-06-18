import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingDate, setBookingDate] = useState('');

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/properties/${id}`
        );

        setProperty(res.data);
      } catch (error) {
        console.error('Error fetching property:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  const handleBooking = async () => {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));

      if (!userInfo) {
        alert('Please login first');
        navigate('/login');
        return;
      }

      if (!bookingDate) {
        alert('Please select a booking date');
        return;
      }

      await axios.post(
        'http://localhost:5000/api/bookings',
        {
          property: property._id,
          bookingDate,
        },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      alert('Booking request sent successfully!');
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.message || 'Booking failed'
      );
    }
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <h3>Loading property...</h3>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="container mt-4">
        <h3>Property not found</h3>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row">

        {/* Property Info */}
        <div className="col-md-8">
          <img
            src={property.image}
            className="img-fluid rounded mb-3"
            alt={property.title}
          />

          <h2>{property.title}</h2>

          <p className="text-muted">
            📍 {property.location}
          </p>

          <h4 className="text-primary">
            ₹ {property.price} / month
          </h4>

          <hr />

          <h5>Description</h5>
          <p>{property.description}</p>

          <h5>Details</h5>

          <ul className="list-unstyled">
            <li>
              <strong>Type:</strong> {property.type}
            </li>

            <li>
              <strong>Status:</strong> {property.status}
            </li>

            <li>
              <strong>Owner:</strong>{' '}
              {property.owner?.name || 'Unknown'}
            </li>
          </ul>
        </div>

        {/* Booking Widget */}
        <div className="col-md-4">
          <div className="card shadow p-3">

            <h5>Book This Property</h5>

            <div className="mb-3">
              <label className="form-label">
                Booking Date
              </label>

              <input
                type="date"
                className="form-control"
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
              />
            </div>

            <button
              className="btn btn-success w-100"
              onClick={handleBooking}
            >
              Request Booking
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

export default PropertyDetails;