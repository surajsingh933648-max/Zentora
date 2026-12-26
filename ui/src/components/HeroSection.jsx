import React from 'react'
import{Link} from 'react-router-dom'

const HeroSection = () => {
  return (
    <div>
      <div className='row'>
        <div className='col-sm-12 hero bg-color2'>
          <div className='row ps-5'>
            <div className='col-sm-6 position-relative'>
              <div className='col-sm-6 ms-5'></div>
              <h3 className='herotitle'>where talent<b className='text-color1'>Meets<br/> opportunity</b>with<br/> zentora</h3>
              <p className='herodes'>connect.collaborate.Earn.post projects,discover global<br/>talent, compare competitive bids, and hire top freelancers<br/>with secure escrow payments on Zentora.</p>
              <Link className='btn bg-color1 mb-5 text light herobtn'>Browse job and project</Link>
              <img src='/images/shape-13.png'className='herodot position-absolute'/>
            </div>
            <div className='col-sm-6 position-relative'>
              <img src='public/images/girl-1.webp'alt=''className='img-fluid w-75'/>
              <img src='/images/h-1-shape-01.png'className='position-absolute herosideimg'/>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroSection
