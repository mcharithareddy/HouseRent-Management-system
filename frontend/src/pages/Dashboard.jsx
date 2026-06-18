import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const [myListings, setMyListings] = useState(0);
  const [myBookings, setMyBookings] = useState(0);
  const [pendingRequests, setPendingRequests] = useState(0);

  useEffect(() => {
    const storedUser = JSON.parse(
      localStorage.getItem('userInfo')
    );

    if (!storedUser) {
      navigate('/login');
      return;
    }

    setUser(storedUser);

    fetchDashboardData(storedUser.token);
  }, [navigate]);

  const fetchDashboardData = async (token) => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const listingsRes = await axios.get(
        'http://localhost:5000/api/properties/my-listings',
        config
      );

      setMyListings(listingsRes.data.length);

      const bookingsRes = await axios.get(
        'http://localhost:5000/api/bookings/my-bookings',
        config
      );

      setMyBookings(bookingsRes.data.length);

      const receivedRes = await axios.get(
        'http://localhost:5000/api/bookings/received',
        config
      );

      const pending = receivedRes.data.filter(
        (booking) => booking.status === 'pending'
      );

      setPendingRequests(pending.length);

    } catch (error) {
      console.error(error);
    }
  };

  if (!user) return null;

  return (
    <div className="container mt-4">

      <div className="mb-4">
        <h2>My Dashboard</h2>

        <p className="text-muted">
          Welcome, <b>{user.name}</b>
        </p>
      </div>

      <div className="row g-3 mb-4">

        <div className="col-md-4">
          <div className="card stat-card text-white bg-primary p-3 text-center">
            <h5>My Listings</h5>
            <h2>{myListings}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card stat-card text-white bg-success p-3 text-center">
            <h5>My Bookings</h5>
            <h2>{myBookings}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card stat-card text-white bg-warning p-3 text-center">
            <h5>Pending Requests</h5>
            <h2>{pendingRequests}</h2>
          </div>
        </div>

      </div>

      <div className="d-flex gap-2">

        <button
          className="btn btn-primary"
          onClick={() => navigate('/add-property')}
        >
          + Add Property
        </button>

        <button
          className="btn btn-outline-primary"
          onClick={() => navigate('/my-listings')}
        >
          My Listings
        </button>

      </div>

    </div>
  );
};

export default Dashboard;