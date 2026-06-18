import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const MyListings = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchMyListings = async () => {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));

      const { data } = await axios.get(
        'http://localhost:5000/api/properties/my-listings',
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      setProperties(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this property?'
    );

    if (!confirmDelete) return;

    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));

      await axios.delete(
        `http://localhost:5000/api/properties/${id}`,
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      setProperties(
        properties.filter((property) => property._id !== id)
      );

      alert('Property deleted successfully');
    } catch (error) {
      console.error(error);
      alert('Failed to delete property');
    }
  };

  const handleEdit = (id) => {
    navigate(`/edit-property/${id}`);
  };

  useEffect(() => {
    fetchMyListings();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">🏠 My Listings</h2>

      {loading ? (
        <p>Loading...</p>
      ) : properties.length === 0 ? (
        <div className="alert alert-info">
          You haven't added any properties yet.
        </div>
      ) : (
        <div className="row">
          {properties.map((property) => (
            <div key={property._id} className="col-md-4 mb-4">
              <div className="card shadow border-0 h-100">

                <img
                  src={property.image}
                  alt={property.title}
                  className="card-img-top"
                  style={{
                    height: '220px',
                    objectFit: 'cover',
                  }}
                />

                <div className="card-body">

                  <h5 className="fw-bold">
                    {property.title}
                  </h5>

                  <p className="text-muted">
                    📍 {property.location}
                  </p>

                  <p className="fw-semibold text-success">
                    ₹ {property.price}
                  </p>

                  <p>
                    <strong>Type:</strong> {property.type}
                  </p>

                  <p>
                    <strong>Status:</strong>{' '}
                    <span
                      className={
                        property.status === 'available'
                          ? 'text-success'
                          : 'text-danger'
                      }
                    >
                      {property.status}
                    </span>
                  </p>

                  <div className="d-flex gap-2 mt-3">

                    <button
                      className="btn btn-warning flex-fill"
                      onClick={() =>
                        handleEdit(property._id)
                      }
                    >
                      ✏ Edit
                    </button>

                    <button
                      className="btn btn-danger flex-fill"
                      onClick={() =>
                        handleDelete(property._id)
                      }
                    >
                      🗑 Delete
                    </button>

                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyListings;