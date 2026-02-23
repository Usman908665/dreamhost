import React from 'react'

const About = () => {
  return (
   <div className="container abt-img">
    <div className="row">
        <div className="col-md-6">
        <img id='img-mobile' src="https://i.pinimg.com/736x/0c/7b/ac/0c7bac2d156cd21f86a0bba1d0b76ee0.jpg" alt="about us"/>
        </div>
        <div className="col-md-6">
        <h1 className="intro">Make your Website <br /> the best it can be with Dream Host  </h1>
        <p className='intro-sub-txt'>
           At Dream Host, we provide high-performance hosting backed by modern technology and dependable support, helping you create a strong and seamless online presence. We believe every website deserves the best. That’s why we offer reliable, secure, and high-speed hosting to help turn your ideas into powerful online experiences that grow online
        </p>
        <button className='btn btn-primary btn-abt'>Get Started Now - $5.99
        </button>
        </div>
    </div>
   </div>
  );
};

export default About;
