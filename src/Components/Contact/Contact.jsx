
import React, { useState } from 'react';
import { SwitchTransition, CSSTransition } from 'react-transition-group';
import './Contact.css';
import message_icon from '../../assets/message_icon.png';
import mail_icon from '../../assets/mail_icon.png';
import phone_icon from '../../assets/phone_icon.png';
import location_icon from '../../assets/location_icon.png';
import white_arrow from '../../assets/white_arrow.png';

const Contact = () => {
  const [activeTab, setActiveTab] = useState('inquiries');
  const [result, setResult] = useState("");
  const [supportResult, setSupportResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);
    formData.append("access_key", "8f3bd8f4-57a3-4a6c-9bfc-ee63ba778c52");
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });
    const data = await response.json();
    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      setResult(data.message);
    }
  };

  const onSupportSubmit = async (event) => {
    event.preventDefault();
    setSupportResult("Sending....");
    const formData = new FormData(event.target);
    formData.append("access_key", "8f3bd8f4-57a3-4a6c-9bfc-ee63ba778c52");
    formData.append("support_type", "technical");
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });
    const data = await response.json();
    if (data.success) {
      setSupportResult("Support Request Submitted Successfully");
      event.target.reset();
    } else {
      setSupportResult(data.message);
    }
  };

  // nodeRef for CSSTransition (React 18+)
  const inquiriesRef = React.useRef(null);
  const supportRef = React.useRef(null);
  return (
    <div className='contact'>
      <div className='contact-tabs'>
        <button
          className={activeTab === 'inquiries' ? 'active' : ''}
          onClick={() => setActiveTab('inquiries')}
        >Inquiries</button>
        <button
          className={activeTab === 'support' ? 'active' : ''}
          onClick={() => setActiveTab('support')}
        >Support</button>
      </div>
      {/* Smooth tab transition */}
      <SwitchTransition mode="out-in">
        <CSSTransition
          key={activeTab}
          timeout={350}
          classNames="fade"
          nodeRef={activeTab === 'inquiries' ? inquiriesRef : supportRef}
        >
          <div ref={activeTab === 'inquiries' ? inquiriesRef : supportRef}>
            {activeTab === 'inquiries' ? (
              <div className='contact-content'>
                <div className="contact-col">
                  <h3>Send us a message<img src={message_icon} alt=''/></h3>
                  <p>
                    Feel free to reach out through contact form or find our contact information below. Your feedback, questions, and suggestions are important to us as we strive to provide exceptional service to our university community.
                  </p>
                  <ul>
                    <li><img src={mail_icon}/>contact@rima.mw</li>
                    <li><img src={phone_icon}/>+265 (0) 995-065-463</li>
                    <li><img src={location_icon}/>Area 23, Midland <br/>Lilongwe, Malawi</li>
                  </ul>
                </div>
                <div className="contact-col">
                  <form onSubmit={onSubmit}>
                    <label>Your name</label>
                    <input type='text' name='name' placeholder='Enter your name' required/>
                    <label>Phone number</label>
                    <input type='tel' name='phone' placeholder='Enter your mobile number' required/>
                    <label>Write your message here</label>
                    <textarea type='text' name='message' placeholder='Enter your message' required/>
                    <button type='submit' className='btn dark-btn'>Submit now<img src={white_arrow} alt=''/></button>
                  </form>
                  <span>{result}</span>
                </div>
              </div>
            ) : (
              <div className='contact-content'>
                <div className="contact-col">
                  <h3>Technical/User Support<img src={message_icon} alt=''/></h3>
                  <p>
                    Are you a client needing help with our products or services? Our support team is here for you. Please fill out the form and our technical experts will get in touch promptly.
                  </p>
                  <ul>
                    <li><img src={mail_icon}/>support@rima.mw</li>
                    <li><img src={phone_icon}/>+265 (0) 995-065-463</li>
                  </ul>
                </div>
                <div className="contact-col">
                  <form onSubmit={onSupportSubmit}>
                    <label>Your name</label>
                    <input type='text' name='name' placeholder='Enter your name' required/>
                    <label>Email</label>
                    <input type='email' name='email' placeholder='Enter your email' required/>
                    <label>Product/Service</label>
                    <input type='text' name='product' placeholder='Product or service name' required/>
                    <label>Describe your issue</label>
                    <textarea type='text' name='issue' placeholder='Describe your issue or request' required/>
                    <button type='submit' className='btn dark-btn'>Request Support<img src={white_arrow} alt=''/></button>
                  </form>
                  <span>{supportResult}</span>
                </div>
              </div>
            )}
          </div>
        </CSSTransition>
      </SwitchTransition>
    </div>
  );
};

export default Contact