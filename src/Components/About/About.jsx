<<<<<<< HEAD
import React from 'react'
import './About.css'
import about_image from '../../assets/about_image.jpg'
import play_icon from '../../assets/play_icon.png'

function About({setPlayState}) {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about_image} alt='' className='about-img'/>
        <img src={play_icon} alt='' className='play-icon' onClick={() => {setPlayState(true)}}/>
      </div>
      <div className="about-right">
        <h3>ABOUT US</h3>
        <h2>
          Empowering Individuals and Businesses.
        </h2>
        <p>
          At Rima, we believe that technology should be both intuitive and powerful. Our team of engineers, designers, and strategists is committed to developing intelligent systems and products that enable businesses and individuals to succeed in a technology-driven environment. We focus on creating scalable software, resilient infrastructure, and adaptive AI, all grounded in clarity, accuracy, and purpose.
        </p>

        <p>
          Rooted in our commitment to innovation and integrity, we have become a trusted partner for organizations aiming to fully leverage their technology investments. Our dedication to excellence motivates us to stay updated with industry trends, so our clients benefit from the latest advancements and best practices.
        </p>

        <p>
          We excel at delivering seamless digital experiences, understanding that technology never stands still — and neither should you or your business.
        </p>
        
      </div>
    </div>
  )
}

=======
import React from 'react'
import './About.css'
import about_image from '../../assets/about_image.jpg'
import play_icon from '../../assets/play_icon.png'

function About({setPlayState}) {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about_image} alt='' className='about-img'/>
        <img src={play_icon} alt='' className='play-icon' onClick={() => {setPlayState(true)}}/>
      </div>
      <div className="about-right">
        <h3>ABOUT US</h3>
        <h2>
          Empowering Individuals and Businesses.
        </h2>
        <p>
          At Rima, we believe that technology should be both intuitive and powerful. Our team of engineers, designers, and strategists is committed to developing intelligent systems and products that enable businesses and individuals to succeed in a technology-driven environment. We focus on creating scalable software, resilient infrastructure, and adaptive AI, all grounded in clarity, accuracy, and purpose.
        </p>

        <p>
          Rooted in our commitment to innovation and integrity, we have become a trusted partner for organizations aiming to fully leverage their technology investments. Our dedication to excellence motivates us to stay updated with industry trends, so our clients benefit from the latest advancements and best practices.
        </p>

        <p>
          We excel at delivering seamless digital experiences, understanding that technology never stands still — and neither should you or your business.
        </p>
        
      </div>
    </div>
  )
}

>>>>>>> 19a0cc8a0e1e05d5cacd38408e7a96772c676422
export default About