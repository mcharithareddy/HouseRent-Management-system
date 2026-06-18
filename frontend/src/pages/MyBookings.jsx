import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));

      const config = {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      const { data } = await axios.get(
        'http://localhost:5000/api/bookings/my-bookings',
        config
      );

      setBookings(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Cancel booking
  const cancelBooking = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;

    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));

      const config = {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      await axios.patch(
        `http://localhost:5000/api/bookings/${id}/cancel`,
        {},
        config
      );

      alert('Booking cancelled successfully');

      fetchBookings();
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.message || 'Failed to cancel booking'
      );
    }
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <h4>Loading bookings...</h4>
      </div>
    );
  }

  return (
    <div className="container mt-4">

      <h2 className="mb-4">My Bookings</h2>

      {bookings.length === 0 ? (
        <div className="alert alert-info">
          No bookings found.
        </div>
      ) : (
        <div className="table-responsive">

          <table className="table table-bordered table-striped">

            <thead className="table-dark">
              <tr>
                <th>Property</th>
                <th>Location</th>
                <th>Booking Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td>
                    {booking.property?.title}
                  </td>

                  <td>
                    {booking.property?.location}
                  </td>

                  <td>
                    {new Date(
                      booking.bookingDate
                    ).toLocaleDateString()}
                  </td>

                  <td>
                    <span
                      className={`badge ${
                        booking.status === 'approved'
                          ? 'bg-success'
                          : booking.status === 'pending'
                          ? 'bg-warning text-dark'
                          : booking.status === 'rejected'
                          ? 'bg-danger'
                          : 'bg-secondary'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>

                  <td>
                    {booking.status !== 'cancelled' && (
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          cancelBooking(booking._id)
                        }
                      >
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>
      )}
    </div>
  );
};

export default MyBookings;