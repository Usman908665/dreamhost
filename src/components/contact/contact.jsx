import React from 'react';

const Contact = () => {
  return (
        <section className="container py-5">
      <div className="row justify-content-center">
        
        <div className="col-lg-6">
          <div className="card p-4 shadow-sm border-0 rounded-4">

            <h2 className="text-center mb-4 fw-bold text-primary">
              Contact Us
            </h2>

            <form>

              {/* Name */}
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="Enter your name" 
                />
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label">Email address</label>
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="Enter your email" 
                />
              </div>

              {/* Message */}
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea 
                  className="form-control" 
                  rows="4" 
                  placeholder="Write your message..."
                ></textarea>
              </div>

              {/* Button */}
              <div className="d-grid">
                <button type="submit" className="btn btn-primary rounded-pill">
                  Send Message
                </button>
              </div>

            </form>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
