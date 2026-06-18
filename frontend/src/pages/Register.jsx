import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
  'http://127.0.0.1:5000/api/auth/register',
  formData
);
  

      setMessage('Registration successful!');

      setTimeout(() => {
        navigate('/login');
      }, 1000);
    } catch (error) {
  console.log('FULL ERROR:', error);
  console.log('RESPONSE:', error.response);
  console.log('MESSAGE:', error.message);

  setMessage(
    error.response?.data?.message ||
    error.message ||
    'Registration failed'
  );
}
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '420px' }}>
      <div className="card p-4 shadow">
        <h2 className="text-center mb-4">Create Account</h2>

        {message && (
          <div className="alert alert-info">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Email address
            </label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Password
            </label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Role
            </label>
            <select
              name="role"
              className="form-select"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="user">
                User (Tenant)
              </option>
              <option value="admin">
                Admin
              </option>
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-success w-100"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;