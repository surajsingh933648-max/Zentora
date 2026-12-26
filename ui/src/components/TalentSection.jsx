import React from 'react'

const TalentSection = () => {
  return (
    <>
      <h6 className='row-py-3'>Featured Freelancers on Zentora</h6>
      <div className="row">
        <div className="col-sm-3 card shadow-lg mx-auto border-0 trendingcard  ">
           <img src='/public/images/team-01.webp'className='img-fluid'/>
           <p className='m-0'>johny</p>
           <p className='m-0 testpost'>UI Designer</p>
        </div>
        <div className="col-sm-3  card shadow-lg mx-auto border-0 trendingcard">
          <img src='/public/images/team-02.webp'className='img-fluid'/>
          <p className='m-0'>shankar</p>
          <p className='m-0 testpost'>software Developer</p>
        </div>
        <div className="col-sm-3 card shadow-lg mx-auto border-0 trendingcard">
          <img src='public/images/team-03.webp'className='img-fluid'/>
          <p className='m-0 '>Sneha</p>
          <p className='m-0 testpost'>Selling Experter</p>
        </div>
        
        
      </div>
    </>
  )
}

export default TalentSection
