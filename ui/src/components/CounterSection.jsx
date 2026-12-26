import React from "react";

const CounterSection = () => {
  const stats = [
    {
      number: "45.2K",
      title: "Freelancers Registered",
    },
    {
      number: "32.4K",
      title: "Projects Completed",
    },
    {
      number: "354+",
      title: "Top Freelancers",
    },
    {
      number: "99.9%",
      title: "Satisfaction Rate",
    },
  ];

  return (
    <section className="counter-section py-5">
      <div className="container bg-light">
        <div className="row text-center">
          {stats.map((item, index) => (
            <div className="col-lg-3 col-md-6 mb-4 " key={index}>
              <div className="counter-card">
                <h1>{item.number}</h1>
                <p>{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CounterSection;
// import React from 'react'

// const CounterSection = () => {
//   return (
//     <>
//       <section className='py-5 bg-light'>
//         <div className='container'>
//           <div className='row g-4'>
//             <div className="col-sm-6">
//               <div className='stat-box text-center'>
//                 <h1>45.2k</h1>
//                 <h6>Freelancers Registered</h6>
//               </div>
//               <div className="col-sm-6">
//                 <div className='stat-box text-center'>
//                   <h1>32.4k</h1>
//                   <h6>projects completed</h6>
//                 </div>
//               </div>
//             </div>

//           </div>




//            <div className='row g-4'>
//             <div className="col-sm-6">
//               <div className='stat-box text-center'>
//                 <h1>45.2k</h1>
//                 <h6>Freelancers Registered</h6>
//               </div>
//               <div className="col-sm-6">
//                 <div className='stat-box text-center'>
//                   <h1>32.4k</h1>
//                   <h6>projects completed</h6>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>
//     </>
//   )
// }

// export default CounterSection
