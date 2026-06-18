import React from 'react';

const Home = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="container mt-5">

      <div className="p-5 mb-4 hero-card">
        <div className="container-fluid py-5">

          <h1 className="display-5 fw-bold">
            {user ? `Welcome, ${user.name}` : "Welcome to HouseRent"}
          </h1>

          <p className="col-md-8 fs-4">
            {user
              ? "You are successfully logged in. Start exploring properties."
              : "Find your dream home or manage your rental properties seamlessly."
            }
          </p>

          <a href="/properties" className="btn btn-primary btn-lg">
            Browse Properties
          </a>

        </div>
      </div>

    </div>
  );
};

export default Home;
