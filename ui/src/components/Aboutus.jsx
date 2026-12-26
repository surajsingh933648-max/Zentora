// import React from 'react'

// const Aboutus = () => {
//   return (
//     <div>
//       <h1>aboutus</h1>
//     </div>
//   )
// }

// export default Aboutus
import React from "react";

const AboutUs = () => {
  return (
    <section className="py-5 bg-light">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold" style={{ color: "#f97316" }}>
            About Zentora
          </h2>
          <p className="text-muted">
            Connecting talented freelancers with ambitious clients across India.
          </p>
        </div>

        {/* Mission Section */}
        <div className="row align-items-center mb-5">
          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="Team Collaboration"
              className="img-fluid rounded shadow"
            />
          </div>

          <div className="col-lg-6">
            <h3 className="fw-bold mb-3">Our Mission</h3>

            <p className="text-muted">
              Zentora empowers freelancers and clients to collaborate
              seamlessly — from posting projects and placing bids to
              finalizing deals with full transparency.
            </p>

            <p className="text-muted">
              We believe great work happens when the right talent finds the
              right opportunity. Whether you're a startup hiring your first
              developer or a seasoned freelancer building your portfolio,
              Zentora provides the tools to connect, collaborate, and earn.
            </p>

            <p className="text-muted">
              Built specifically for the Indian market, our platform supports
              INR-based transactions and a simple credit-based bidding system
              that makes hiring and freelancing efficient and affordable.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="row text-center mb-5">
          <div className="col-md-4">
            <div className="p-4 shadow-sm bg-white rounded">
              <h2 className="fw-bold" style={{ color: "#f97316" }}>
                500+
              </h2>
              <p className="mb-0">Active Freelancers</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="p-4 shadow-sm bg-white rounded">
              <h2 className="fw-bold" style={{ color: "#f97316" }}>
                200+
              </h2>
              <p className="mb-0">Projects Posted</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="p-4 shadow-sm bg-white rounded">
              <h2 className="fw-bold" style={{ color: "#f97316" }}>
                98%
              </h2>
              <p className="mb-0">Client Satisfaction</p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="row g-4">

          {/* Clients */}
          <div className="col-lg-6">
            <div className="card border-0 shadow h-100">
              <div className="card-body p-4">
                <h4
                  className="fw-bold mb-3"
                  style={{ color: "#f97316" }}
                >
                  For Clients
                </h4>

                <p className="text-muted">
                  Post projects with clear budgets and timelines. Review
                  competitive bids from verified freelancers and choose the
                  perfect match for your business needs.
                </p>

                <ul className="text-muted">
                  <li>Post projects quickly</li>
                  <li>Receive competitive bids</li>
                  <li>Hire verified freelancers</li>
                  <li>Track project progress</li>
                  <li>Manage everything from one dashboard</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Freelancers */}
          <div className="col-lg-6">
            <div className="card border-0 shadow h-100">
              <div className="card-body p-4">
                <h4
                  className="fw-bold mb-3"
                  style={{ color: "#f97316" }}
                >
                  For Freelancers
                </h4>

                <p className="text-muted">
                  Discover live projects, submit bids using credits, and
                  build your professional reputation while growing your
                  earnings on the platform.
                </p>

                <ul className="text-muted">
                  <li>Browse live opportunities</li>
                  <li>Bid using credit plans</li>
                  <li>Create a professional profile</li>
                  <li>Win projects and earn more</li>
                  <li>Choose Starter, Pro, or Elite plans</li>
                </ul>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutUs;