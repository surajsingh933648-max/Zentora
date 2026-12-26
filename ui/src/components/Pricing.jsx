// import React from 'react'

// const Pricing = () => {
//   return (
//     <div>
//       <h6 className='text-secondary'>FREELANCER PLANS</h6>
//       <h1 className='text-dark'>Buy Credits. Place Bids.Win Projects.</h1>
//       <p className='text-secondary'>Every bid costs 1 credit. Choose a plan, get monthly credits, and start bidding on projects. Clients post jobs for free — plans are for freelancers only.</p>
//       <div className="row">
//         <div className="col-sm-4">STARTER
//           <h1>$0/month</h1><br/>
//           <p>for new freelancers getting started</p>
//         </div>
//         <div className="col-sm-4 "></div>
//         <div className="col-sm-4"></div>
//       </div>
//     </div>
//   )
// }

// export default Pricing
import React from "react";

const Pricing = () => {
  const plans = [
    {
      title: "Starter",
      price: "₹0/month",
      features: [
        "10 bidding credits /month",
        "Browse all open projects",
        "Basic profile and portfolio",
        "priority bid visibility",
        "Bid analytics dashboard",
      ],
    },
    {
      title: "Professional",
      price: "₹499",
      features: [
        "Browse all open projects",
        "50 bidding credits/month",
        "25 Project Posts",
        "Unlimited Talent Views",
        "Priority bid visibility",
      ],
    },
    {
      title: "Enterprise",
      price: "₹1999/month",
      features: [
        "premium portfolio showcase",
        "200 bidding credits/month",
        "Unlimited Projects",
        "Unlimited Talent Access",
        "priority and visibility",
        "Bid analytics & insights",
      ],
    },
  ];

  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Pricing Plans</h1>
        <p className="text-muted">
          Choose the plan that fits your business needs
        </p>
      </div>

      <div className="row">
        {plans.map((plan, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card shadow-lg border-0 h-100">
              <div className="card-body text-center">
                <h3>{plan.title}</h3>

                <h2 className="my-4 text-primary">
                  {plan.price}
                  <span className="fs-6 text-muted">/month</span>
                </h2>

                <ul className="list-group list-group-flush mb-4">
                  {plan.features.map((item, i) => (
                    <li key={i} className="list-group-item">
                      ✓ {item}
                    </li>
                  ))}
                </ul>

                <button className="btn btn-primary w-100">
                  Get Started
                </button>
                
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;