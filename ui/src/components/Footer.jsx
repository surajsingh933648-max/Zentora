import React from 'react'
import{Link}from 'react-router-dom'
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { IoLogoLinkedin } from "react-icons/io5";
import { FaTelegram } from "react-icons/fa";
const FooterSection = () => {
  return (
    <div>
    <div className='row footer bg-dark'>
    <div className="col-sm-3 text-light">
      <h6>Zentora</h6>
      <p>Zentora-where Talent Meets opportunity. the future of freelancing is here.connect.collaborate Earn.
        <br/><b>Add:</b>70-80 page upper st norwich NR2<br/>
        <b>call:</b>+01 123 5641 231<br/><b>Email:@zentora.com</b></p>
    </div>
    <div className="col-sm-3 text-light">
      <h6>Zentora Platform</h6>
      <p>About<br/>Browse Projects<br/>Find Freelancers<br/>post a project<br/>How it works<br/>success stories</p>
    </div>
    <div className="col-sm-3 text-light">
      <h6>Links</h6>
      <p>Contact us<br/>Gallery<br/>News & Articles<br/>FAQtm$<br/>coming soon<br/>sign in/Registration</p>
    </div>
    <div className="col-sm-3 text-light">
      <h6>Contacts</h6>
     <p>Enter your email address to register to our newsletter subscription</p><br/>
     <Link className='btn bg-color1 mb-5 text light superbtn'>your email</Link>
     <Link className='btn bg-color1 mb-5 text light herobtn'>Subscribe </Link>
     <br/>
<FaFacebook />
<FaInstagramSquare />
<IoLogoLinkedin />
<FaTelegram />
    </div>
    </div>
    </div>
  )
}

export default FooterSection
