import React from 'react'

const Services = () => {
    return (
        <section className="container mt-4 py-5 bg-light rounded-4">
            <div className="text-center mb-5">
                <h2 className="fw-bold">Our Services</h2>
                <p className="text-muted">Discover our best, fast, and affordable services</p>
            </div>

            <div className="row g-4">
                <div className="col-md-6 col-lg-4">
                    <div className="card premium-card h-100 border-0">
                        <img
                            src="https://images.unsplash.com/photo-1606857521015-7f9fcf423740?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                            className="card-img-top"
                            alt="Cupcake"
                        />
                        <div className="card-body">
                            <h5 className="card-title fw-bold mt-2">Dedicated Servers</h5>
                            <p className="card-text text-muted">
                                Secure your files with dedicated servers and cPanels
                            </p>
                            <button className="btn card-btn">Read More</button>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4">
                    <div className="card premium-card h-100 border-0">
                        <img
                            src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aXQlMjBjb21wYW55fGVufDB8fDB8fHww"
                            className="card-img-top"
                            alt="Cupcake"
                        />
                        <div className="card-body">
                            <h5 className="card-title fw-bold mt-2">Optimized Performance</h5>
                            <p className="card-text text-muted">
                                Get your website hosted at fast and optimized speed 
                            </p>
                            <button className="btn card-btn">Read More</button>
                        </div>
                    </div>
                </div>
                <div className="col-md-6 col-lg-4">
                    <div className="card premium-card h-100 border-0">
                        <img
                            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGl0JTIwY29tcGFueXxlbnwwfHwwfHx8MA%3D%3D"
                            className="card-img-top"
                            alt="Cupcake"
                        />
                        <div className="card-body">
                            <h5 className="card-title fw-bold mt-2">Unlimited Bandwidth</h5>
                            <p className="card-text text-muted">
                                Get Unlimited Bandwidth for your large projects for free
                            </p>
                            <button className="btn card-btn">Read More</button>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Services;
