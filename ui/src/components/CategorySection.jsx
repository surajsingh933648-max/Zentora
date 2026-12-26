
// import React from "react";
// import { DiAndroid } from "react-icons/di";

// const categories = [
//   "Web & Software Development",
//   "Design & Creative",
//   "Writing & Translation",
//   "Admin Support",
//   "Data Science & Analytics",
//   "Marketing",
//   "Accounting & Consulting",
//   "IT & Networking",
//   "Video & Animation",
// ];

// const CategorySection = () => {
//   return (
//     <section className="py-5 category">
//       <div className="container">
//         <h2 className="text-center mb-3">
//           Browse Talent <span className="text-primary">By Category</span>
//         </h2>

//         <hr className="w-25 mx-auto mb-5" />

//         <div className="row g-4">
//           {categories.map((category, index) => (
//             <div className="col-lg-4 col-md-6" key={index}>
//               <div className="card border-0 shadow-lg catcard h-100">
//                 <div className="card-body d-flex align-items-center">
//                   <DiAndroid className="fs-1 text-primary me-3" />
//                   <h6 className="mb-0">{category}</h6>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CategorySection;
import React from 'react';
import { DiAndroid } from "react-icons/di";

const CategorySection = () => {
  return (
    <div className="py-3 category">
      <div className="container">
        <div className="webheading text-center">
          Browse Talent <b className="text-color1">By Category</b>
        </div>

        <hr className="w-25 mx-auto text-color1" />

        {/* First Row */}
        <div className="row py-2">
          <div className="col-sm-4">
            <div className="card border-0 shadow-lg catcard">
              <div className="row p-3">
                <div className="col-2">
                  <DiAndroid className="fs-3" />
                </div>
                <div className="col-10">Web & Software Development</div>
              </div>
            </div>
          </div>

          <div className="col-sm-4">
            <div className="card border-0 shadow-lg catcard">
              <div className="row p-3">
                <div className="col-2">
                  <DiAndroid className="fs-3" />
                </div>
                <div className="col-10">Design & Creative</div>
              </div>
            </div>
          </div>

          <div className="col-sm-4">
            <div className="card border-0 shadow-lg catcard">
              <div className="row p-3">
                <div className="col-2">
                  <DiAndroid className="fs-3" />
                </div>
                <div className="col-10">Writing & Translation</div>
              </div>
            </div>
          </div>
        </div>

        {/* Second Row */}
        <div className="row py-2">
          <div className="col-sm-4">
            <div className="card border-0 shadow-lg catcard">
              <div className="row p-3">
                <div className="col-2">
                  <DiAndroid className="fs-3" />
                </div>
                <div className="col-10">Admin Support</div>
              </div>
            </div>
          </div>

          <div className="col-sm-4">
            <div className="card border-0 shadow-lg catcard">
              <div className="row p-3">
                <div className="col-2">
                  <DiAndroid className="fs-3" />
                </div>
                <div className="col-10">Data Science & Analytics</div>
              </div>
            </div>
          </div>

          <div className="col-sm-4">
            <div className="card border-0 shadow-lg catcard">
              <div className="row p-3">
                <div className="col-2">
                  <DiAndroid className="fs-3" />
                </div>
                <div className="col-10">Marketing</div>
              </div>
            </div>
          </div>
        </div>

        {/* Third Row */}
        <div className="row py-2">
          <div className="col-sm-4">
            <div className="card border-0 shadow-lg catcard">
              <div className="row p-3">
                <div className="col-2">
                  <DiAndroid className="fs-3" />
                </div>
                <div className="col-10">Accounting & Consulting</div>
              </div>
            </div>
          </div>

          <div className="col-sm-4">
            <div className="card border-0 shadow-lg catcard">
              <div className="row p-3">
                <div className="col-2">
                  <DiAndroid className="fs-3" />
                </div>
                <div className="col-10">IT & Networking</div>
              </div>
            </div>
          </div>

          <div className="col-sm-4">
            <div className="card border-0 shadow-lg catcard">
              <div className="row p-3">
                <div className="col-2">
                  <DiAndroid className="fs-3" />
                </div>
                <div className="col-10">Video & Animation</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CategorySection;