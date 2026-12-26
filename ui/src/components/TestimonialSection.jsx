import React from 'react'
import{Link}from 'react-router-dom'
import { FaStar } from "react-icons/fa";
const TestimonialSection = () => {
  return (
    <>
    <div className='row py-3'testimonial>
      <div className='col-sm-10 mx-auto'></div>
      <div className='webheading'>Our<b className='text-color1'>Testimonial</b></div>
          <hr className='w-25 mx-auto text-color1'/>
          <div className='row'>
            <div className='col-sm-6'>
              <span className=''>Testimonial</span>
              <h3 className='testhead'>What our zentora <br/>community says</h3>
              <p>clients and freelancers worldwide trust zentora to connect collaborate and earn-bulding careers and businesses without borders.</p>
              <Link className='bg-color1 px-4 py-2 text-light'>view all</Link>
            </div>
            <div className='col-sm-3'>
              <div className='shadow-lg p-3'>
                <img src='/images/testimonial-04.jpg'className='img-fluid rounded-circle'/>
                <p className='testp'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatibus inventore eaque maiores culpa! Error consequuntur laborum alias blanditiis velit soluta aliquid omnis nisi asperiores tempore, odio in numquam praesentium ipsam?</p>
                  

                <p className='teststar'>
                  <FaStar className='text-warning' />
                  <FaStar className='text-warning' />
                  <FaStar className='text-warning' />
                  <FaStar className='text-warning' />
                  <FaStar className='text-warning' />
                  </p>
                  <p className='m-0'>Suraj Singh</p>
                  <p className='m-0 testpost'> Software Enginner</p>
              </div>
            </div>
            <div className='col-sm-3'>
              <div className='shadow-lg p-3'>
                <img src='/public/images/testimonial-02.png'className='img-fluid rounded-circle'/>
                <p className='testp'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatibus inventore eaque maiores culpa! Error consequuntur laborum alias blanditiis velit soluta aliquid omnis nisi asperiores tempore, odio in numquam praesentium ipsam?</p>
                  

                <p className='teststar'>
                  <FaStar className='text-warning' />
                  <FaStar className='text-warning' />
                  <FaStar className='text-warning' />
                  <FaStar className='text-warning' />
                  <FaStar className='text-warning' />
                  </p>
                  <p className='m-0'>Sumit prajapati</p>
                  <p className='m-0 testpost'> Software Enginner</p>
              </div>
            </div>
          </div>
    </div>
    </>
  )
}

export default TestimonialSection
