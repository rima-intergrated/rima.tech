<<<<<<< HEAD
import React from 'react'
import './Contact.css'
import message_icon from'../../assets/message_icon.png'
import mail_icon from'../../assets/mail_icon.png'
import phone_icon from'../../assets/phone_icon.png'
import location_icon from'../../assets/location_icon.png'
import white_arrow from '../../assets/white_arrow.png'

const Contact = () => {

  const [result, setResult] = React.useState("");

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
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className='contact'>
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
  )
}

=======
import React from 'react'
import './Contact.css'
import message_icon from'../../assets/message_icon.png'
import mail_icon from'../../assets/mail_icon.png'
import phone_icon from'../../assets/phone_icon.png'
import location_icon from'../../assets/location_icon.png'
import white_arrow from '../../assets/white_arrow.png'

const Contact = () => {

  const [result, setResult] = React.useState("");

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
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className='contact'>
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
  )
}

>>>>>>> 19a0cc8a0e1e05d5cacd38408e7a96772c676422
export default Contact