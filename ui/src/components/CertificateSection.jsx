// import React from 'react';

// const CertificateSection = () => {
//   return (
//     <div className="container py-5">
//       <div className="text-center mb-5">
//         <h3 className="bg-light d-inline-block px-3 py-2 rounded">
//           TRUSTED BY TEAMS
//         </h3>
//         <h2 className="mt-3">Companies That Hire on Zentora</h2>
//         <p className="text-muted">
//           From startups to enterprises, global businesses use Zentora
//           to find talent and get work done without borders.
//         </p>
//       </div>

//       <div className="row g-4">
//         <div className="col-md-4">
//           <div className="card shadow border-0 p-3 text-center">
//             <img src="public/images/brand-08.png" alt="Brand" className="img-fluid" />
//           </div>
//         </div>

//         <div className="col-md-4">
//           <div className="card shadow border-0 p-3 text-center">
//             <img src="/images/brand-02.png" alt="Brand" className="img-fluid" />
//           </div>
//         </div>

//         <div className="col-md-4">
//           <div className="card shadow border-0 p-3 text-center">
//             <img src="/images/brand-04.png" alt="Brand" className="img-fluid" />
//           </div>
//         </div>

//         <div className="col-md-4">
//           <div className="card shadow border-0 p-3 text-center">
//             <img src="/images/brand-03.png" alt="Brand" className="img-fluid" />
//           </div>
//         </div>

//         <div className="col-md-4">
//           <div className="card shadow border-0 p-3 text-center">
//             <img src="/images/brand-05.png" alt="Brand" className="img-fluid" />
//           </div>
//         </div>

//         <div className="col-md-4">
//           <div className="card shadow border-0 p-3 text-center">
//             <img src="/images/brand-07.png" alt="Brand" className="img-fluid" />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CertificateSection;
import React from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'

const CertificateSection = () => {
  return (
    <section className="cta-section">
      <div className="container position-relative text-center">
        <img src="/images/shape-13.png" alt="" className="cta-dots-left" />
        <img src="/images/shape-10.png" alt="" className="cta-wave-left" />
        <img src="/images/shape-13.png" alt="" className="cta-dots-right" />

        <h2 className="cta-line1">
          Hire. Work. <span>Grow.</span>
        </h2>
        <h3 className="cta-line2">Start Your Journey on Zentora</h3>
        <Link to="/register" className="btn btn-teal cta-btn">
          Get started now <FaArrowRight className="ms-2" />
        </Link>
      </div>
    </section>
  )
}

export default CertificateSection