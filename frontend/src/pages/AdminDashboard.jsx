import React, { useEffect, useState } from 'react';
import api from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProperties: 0,
    totalBookings: 0,
    rentedProperties: 0,
  });

  const [users, setUsers] = useState([]);
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      const [statsRes, usersRes, propertiesRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
        api.get('/admin/properties'),
      ]);

      setStats(statsRes.data);
      setUsers(usersRes.data);
      setProperties(propertiesRes.data);
    } catch (error) {
      console.error('Admin data fetch error:', error);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Admin Dashboard</h2>

      {/* Stats */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
         <div className="card stat-card text-white bg-primary p-3 text-center">
            <h5>Total Users</h5>
            <h2>{stats.totalUsers}</h2>
          </div>
        </div>

        <div className="col-md-3">
           <div className="card stat-card text-white bg-primary p-3 text-center">
            <h5>Total Properties</h5>
            <h2>{stats.totalProperties}</h2>
          </div>
        </div>

        <div className="col-md-3">
           <div className="card stat-card text-white bg-primary p-3 text-center">
            <h5>Total Bookings</h5>
            <h2>{stats.totalBookings}</h2>
          </div>
        </div>

        <div className="col-md-3">
           <div className="card stat-card text-white bg-primary p-3 text-center">
            <h5>Rented Properties</h5>
            <h2>{stats.rentedProperties}</h2>
          </div>
        </div>
      </div>

      {/* Users */}
      <h4>All Users</h4>

      <div className="table-responsive mb-4">
        <table className="table table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Registered On</th>
            </tr>
          </thead>

          <tbody>
            {users.length > 0 ? (
              users.map((user, index) => (
                <tr key={user._id}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Properties */}
      <h4>All Properties</h4>

      <div className="table-responsive">
        <table className="table table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Location</th>
              <th>Price</th>
              <th>Type</th>
              <th>Status</th>
              <th>Owner</th>
            </tr>
          </thead>

          <tbody>
            {properties.length > 0 ? (
              properties.map((property, index) => (
                <tr key={property._id}>
                  <td>{index + 1}</td>
                  <td>{property.title}</td>
                  <td>{property.location}</td>
                  <td>₹{property.price}</td>
                  <td>{property.type}</td>
                  <td>{property.status}</td>
                  <td>{property.owner?.name || 'N/A'}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center">
                  No properties found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;