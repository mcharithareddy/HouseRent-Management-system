import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ReceivedBookings = () => {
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
        'http://localhost:5000/api/bookings/received',
        config
      );

      setBookings(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));

      const config = {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      await axios.patch(
        `http://localhost:5000/api/bookings/${id}/status`,
        { status },
        config
      );

      alert(`Booking ${status}`);

      fetchBookings();
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message);
    }
  };

  if (loading) return <h4 className="container mt-4">Loading...</h4>;

  return (
    <div className="container mt-4">

      <h2 className="mb-4">
        Booking Requests Received
      </h2>

      {bookings.length === 0 ? (
        <div className="alert alert-info">
          No booking requests found.
        </div>
      ) : (
        <table className="table table-bordered">

          <thead className="table-dark">
            <tr>
              <th>Property</th>
              <th>User</th>
              <th>Email</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {bookings.map((booking) => (
              <tr key={booking._id}>

                <td>{booking.property?.title}</td>

                <td>{booking.user?.name}</td>

                <td>{booking.user?.email}</td>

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
                        : booking.status === 'rejected'
                        ? 'bg-danger'
                        : booking.status === 'pending'
                        ? 'bg-warning text-dark'
                        : 'bg-secondary'
                    }`}
                  >
                    {booking.status}
                  </span>
                </td>

                <td>

                  {booking.status === 'pending' && (
                    <>
                      <button
                        className="btn btn-success btn-sm me-2"
                        onClick={() =>
                          updateStatus(
                            booking._id,
                            'approved'
                          )
                        }
                      >
                        Approve
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          updateStatus(
                            booking._id,
                            'rejected'
                          )
                        }
                      >
                        Reject
                      </button>
                    </>
                  )}

                </td>

              </tr>
            ))}

          </tbody>

        </table>
      )}
    </div>
  );
};

export default ReceivedBookings;