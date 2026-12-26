import React from 'react'
import { GrAchievement } from "react-icons/gr";
const TrustedSection = () => {
  return (
    <>
    <div className='row py-3'trusted>
      <div className='col-sm-10 mx-auto'>
      <div className='webheading'>Trusted  <b className='text-color1'>Teams</b></div>
          <hr className='w-25 mx-auto text-color1'/>
          <div className='row'>
            <div className="col-sm-6 position-relative pt-5">
              <img src='/images/about-01.webp'className='img-fluid rounded-3'/>
              <div className='shadow-lg p-1 position-absolute w-50 trustedimg'>
             <img src='/images/Image-2.png' className='img-fluid rounded-3'/>
              </div>
              
            </div>
            <div className="col-sm-6 trusteddiv">
              <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                 Impedit fugit quasi omnis, nesciunt explicabo unde deleniti veritatis 
                 officiis blanditiis voluptas, at cum quas recusandae? Id,
                  vero blanditiis! Voluptate, incidunt harum?</p>
                   <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                 Impedit fugit quasi omnis, nesciunt explicabo unde deleniti veritatis 
                 officiis blanditiis voluptas, at cum quas recusandae? Id,
                  vero blanditiis! Voluptate, incidunt harum?</p>
   
                 <p>
                 
                   <GrAchievement className='text-color1' />Expert freelancer<br/>
                  <GrAchievement className='text-color1' />safe escrow payments<br/>
                  <GrAchievement className='text-color1' />24/7 priority support<br/></p>
            </div>
          </div>
    </div>
    </div>
    </>
  )
}

export default TrustedSection
