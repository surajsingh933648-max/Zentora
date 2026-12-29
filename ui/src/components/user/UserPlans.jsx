import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaCheck, FaTimes } from "react-icons/fa";
import Swal from "sweetalert2";
import { API_URL } from "../../config/api";

const UserPlans = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get(
        `${API_URL}/admin-get-plans`
      );
      setData(res?.data?.result || []);
    } catch (error) {
      console.log(error);
    }
  };

  const handlePurchasePlan = (item) => {
    const info = JSON.parse(localStorage.getItem("info"));

    const planId = item?._id;
    const userId = info?._id;

    Swal.fire({
      title: "Are you sure?",
      text: "Do you want to purchase this plan?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, purchase it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const payload = { planId, userId };

          const res = await axios.post(
            `${API_URL}/user-purchase-plan`,
            payload
          );

          if (res?.data?.success) {
            Swal.fire({
              title: "Plan Purchased",
              text: res?.data?.message,
              icon: "success",
            });
          } else {
            Swal.fire({
              title: "Purchase Failed",
              text: res?.data?.message,
              icon: "error",
            });
          }
        } catch (error) {
          Swal.fire({
            title: "Error",
            text: "Something went wrong!",
            icon: "error",
          });
          console.log(error);
        }
      }
    });
  };

  return (
    <section className="pricing-section section-pad">
      <div className="container">
        <div className="row g-4 justify-content-center">
          {data?.map((item) => (
            <div
              className="col-12 col-sm-6 col-lg-4"
              key={item?._id}
            >
              <div className="pricing-card popular h-100">
                {item?.popular && (
                  <span className="popular-badge">
                    Most Popular
                  </span>
                )}

                <div className="pricing-card-top">
                  <h4>{item?.name}</h4>

                  <p className="plan-price">
                    ₹{item?.price} <span>/ month</span>
                  </p>

                  <p className="plan-desc">
                    {item?.tagline}
                  </p>

                  <ul className="plan-features list-unstyled">
                    <li className="on">
                      <FaCheck className="feat-icon" />
                      <span>
                        {item?.credits} bidding credits /
                        month
                      </span>
                    </li>

                    <li className="on">
                      <FaCheck className="feat-icon" />
                      <span>
                        Browse all open projects
                      </span>
                    </li>

                    <li className="on">
                      <FaCheck className="feat-icon" />
                      <span>
                        Enhanced portfolio profile
                      </span>
                    </li>

                    <li className="on">
                      <FaCheck className="feat-icon" />
                      <span>
                        Priority bid visibility
                      </span>
                    </li>

                    <li className="off">
                      <FaTimes className="feat-icon" />
                      <span>
                        Bid analytics dashboard
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="pricing-card-bottom">
                  <button
                    onClick={() =>
                      handlePurchasePlan(item)
                    }
                    type="button"
                    className="plan-btn plan-btn-solid"
                  >
                    Get Plan
                  </button>

                  <p className="plan-footer">
                    50 credits included · 1 credit per bid
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UserPlans;