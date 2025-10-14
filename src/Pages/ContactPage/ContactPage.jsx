import React from 'react'
import './ContactPage.css'
import Contact from '../../Components/Contact/Contact'

function ContactPage() {
  return (
    <div>
      {/* Hero Section */}
      <div className='contact-page-hero'>
        <div className="contact-page-text">
          <h2>Contact Us</h2>
          <p>Get in touch with us - we'd love to hear from you</p>        
        </div>
      </div>
      
      {/* Contact Form Section */}
      <div className='container'>
        <Contact/>
      </div>
    </div>
  )
}

export default ContactPage