// import React from 'react'

// const Services = () => {
//   return (
//     <div>
//       <h1>service</h1>
//     </div>
//   )
// }

// export default Services
import React from "react";
import {
  BiBriefcase,
  BiCoinStack,
  BiCheckShield,
  BiWallet,
  BiUserCircle,
  BiBracket
} from "react-icons/bi";

const Services = () => {
  const services = [
    {
      icon: <BiBriefcase size={50} />,
      title: "Project Posting",
      description:
        "Clients post projects with title, description, budget (₹), and timeline. No category hassle — just clear requirements.",
    },
    {
      icon: <BiCoinStack size={50} />,
      title: "Credit-Based Bidding",
      description:
        "Freelancers use credits to place bids. 1 credit = 1 bid. Plans from Starter (10 credits) to Elite (200 credits).",
    },
    {
      icon: <BiBracket size={50} />,
      title: "Deal Finalization",
      description:
        "Clients review all bids, select a freelancer, and finalize the deal. Other bids are automatically rejected.",
    },
    {
      icon: <BiWallet size={50} />,
      title: "Escrow & Payments",
      description:
        "Secure escrow monitoring for accepted bids. Track platform volume and accepted bid values in real time.",
    },
    {
      icon: <BiUserCircle size={50} />,
      title: "Profile Management",
      description:
        "Update photo, contact info, bio, skills, and hourly rate. Separate flows for Admin, Client, and Freelancer.",
    },
    {
      icon: <BiBracket size={50} />,
      title: "Admin Dashboard",
      description:
        "Manage users, clients, projects, credit plans, and bids. Full platform oversight from one central panel.",
    },
  ];

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold">Our Services</h2>
        <p className="text-muted">
          Complete Freelancing Marketplace Solution
        </p>
      </div>

      <div className="row g-4">
        {services.map((service, index) => (
          <div className="col-md-6 col-lg-4" key={index}>
            <div className="card h-100 shadow border-0">
              <div className="card-body text-center">
                <div className="mb-3 text-primary">
                  {service.icon}
                </div>

                <h5 className="fw-bold">{service.title}</h5>

                <p className="text-muted">
                  {service.description}
                </p>

                <button className="btn btn-outline-primary">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;