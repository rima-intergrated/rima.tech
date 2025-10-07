<<<<<<< HEAD
import React, { useRef } from 'react'
import './Testimonials.css'
import back_icon from '../../assets/back_icon.png'
import next_icon from '../../assets/next_icon.png'
import user_1 from '../../assets/user_1.png'
import user_2 from '../../assets/user_2.jpg'
import user_3 from '../../assets/user_3.jpg'
import user_4 from '../../assets/user_4.jpg'

function Testimonials() {

  const slider = useRef();
  let tx = 0;

  const slideForward = () => {
    if (tx > -50) {
        tx -= 25;
    }

    slider.current.style.transform = `translateX(${tx}%)`
  }

  const slideBackward = () => {
    if (tx < 0) {
        tx += 25;
    }

    slider.current.style.transform = `translateX(${tx}%)`
  }

  return (
    <div className='testimonials'>
      <img src={next_icon} alt='Next testimonial' className='next-btn' onClick={slideForward}/>
      <img src={back_icon} alt='Previous testimonial' className='back-btn' onClick={slideBackward}/>
      <div className="slider">
        <ul ref={slider}>
          {testimonials.map((testimonial, index) => (
            <li key={index}>
              <div className="slide">
                <div className="testimonial-content">
                  <div className="quote-icon">"</div>
                  <p>{testimonial.content}</p>
                </div>
                <div className="user-info">
                  <img src={testimonial.image} alt={testimonial.name}/>
                  <div className="user-details">
                    <h3>{testimonial.name}</h3>
                    <span className="role">{testimonial.role}</span>
                    <span className="company">{testimonial.company}</span>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

=======
import React, { useRef } from 'react'
import './Testimonials.css'
import back_icon from '../../assets/back_icon.png'
import next_icon from '../../assets/next_icon.png'
import user_1 from '../../assets/user_1.png'
import user_2 from '../../assets/user_2.jpg'
import user_3 from '../../assets/user_3.jpg'
import user_4 from '../../assets/user_4.jpg'

function Testimonials() {

  const slider = useRef();
  let tx = 0;

  const slideForward = () => {
    if (tx > -50) {
        tx -= 25;
    }

    slider.current.style.transform = `translateX(${tx}%)`
  }

  const slideBackward = () => {
    if (tx < 0) {
        tx += 25;
    }

    slider.current.style.transform = `translateX(${tx}%)`
  }

  return (
    <div className='testimonials'>
      <img src={next_icon} alt='Next testimonial' className='next-btn' onClick={slideForward}/>
      <img src={back_icon} alt='Previous testimonial' className='back-btn' onClick={slideBackward}/>
      <div className="slider">
        <ul ref={slider}>
          {testimonials.map((testimonial, index) => (
            <li key={index}>
              <div className="slide">
                <div className="testimonial-content">
                  <div className="quote-icon">"</div>
                  <p>{testimonial.content}</p>
                </div>
                <div className="user-info">
                  <img src={testimonial.image} alt={testimonial.name}/>
                  <div className="user-details">
                    <h3>{testimonial.name}</h3>
                    <span className="role">{testimonial.role}</span>
                    <span className="company">{testimonial.company}</span>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

>>>>>>> 19a0cc8a0e1e05d5cacd38408e7a96772c676422
export default Testimonials