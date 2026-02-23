import React from 'react';

const   Hero = () => {
  return (
  <section className="container py-5">
      <div className="row align-items-center">
        <div className="col-lg-6 text-center text-lg-start mb-4 mb-lg-0">
          <h1 className="display-4 fw-bold mb-3">
            Host Your Dream Website Today
          </h1>

          <p className="lead text-muted mb-4">
           The best and fast way to host your website with Dream Host and make your online presence even better, get started today with low budget
          </p>

          <button className="btn btn-primary px-4 py-2">
            Host Your Website - $5.99
          </button>
        </div>
        <div className="col-lg-6 text-center">
          <img
            src="https://i.pinimg.com/736x/5e/6f/f8/5e6ff8b408d93ffff87681511e9a41ec.jpg"
            alt="Cupcakes"
            className="img-fluid"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;
