import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddProperty = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    price: '',
    type: '',
    image: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));

      await axios.post(
        'http://localhost:5000/api/properties',
        formData,
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`
          }
        }
      );

      alert('Property added successfully!');
      navigate('/dashboard');

    } catch (error) {
      alert(error.response?.data?.message || 'Error adding property');
    }
  };

  return (
    <div className="container mt-4">

      <h2>Add Property</h2>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <input
            className="form-control"
            placeholder="Title"
            name="title"
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <textarea
            className="form-control"
            placeholder="Description"
            name="description"
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <input
            className="form-control"
            placeholder="Location"
            name="location"
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <input
            type="number"
            className="form-control"
            placeholder="Price"
            name="price"
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <select
            className="form-select"
            name="type"
            onChange={handleChange}
            required
          >
            <option value="">Select Type</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Room">Room</option>
          </select>
        </div>

        <div className="mb-3">
          <input
            className="form-control"
            placeholder="Image URL"
            name="image"
            onChange={handleChange}
            required
          />
        </div>

        <button className="btn btn-primary">
          Add Property
        </button>

      </form>

    </div>
  );
};

export default AddProperty;