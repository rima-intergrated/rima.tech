<<<<<<< HEAD
import React, { useState } from 'react'
import Hero from '../../Components/Hero/Hero'
import Programs from '../../Components/Programs/Programs'
import Title from '../../Components/Title/Title'
import About from '../../Components/About/About'
import Campus from '../../Components/Campus/Campus'
import Testimonials from '../../Components/Testimonials/Testimonials'
import VideoPlayer from '../../Components/VideoPlayer/VideoPlayer'

const Home = () => {
  const [playState, setPlayState] = useState(false);
  
  return (
    <div>
      <Hero/>       
      <div className='container'> 
        <About setPlayState={setPlayState}/>    
      </div>
      <div className='programs-section'>
        <div className='programs-container'>
          <Title subTitle='Our Business' title='What We Offer'/>
          <div className='programs-intro'>
            <p>We deliver comprehensive technology solutions that drive business transformation. From cutting-edge software development to advanced AI implementations and robust infrastructure services, our expert team is dedicated to helping organizations thrive in the digital age through innovative, scalable, and secure technology solutions.</p>
          </div>
          <Programs/>
        </div>
      </div>
      <div className='news-section'>
        <div className='news-container'>
          <Title subTitle='News and Press' title='Our Journey, Captured and Shared.'/>
          <Campus/>
        </div>
      </div>
      <div className='cta-section'>
        <div className='cta-container'>
          <div className='cta-content'>
            <h2>Ready to Transform Your Business?</h2>
            <p>Let's discuss how our innovative technology solutions can drive your business forward. Get in touch with our expert team today.</p>
            <div className='cta-buttons'>
              <a href='/contact' className='btn primary-btn'>Get Started</a>
              <a href='/about' className='btn secondary-btn'>Learn More</a>
            </div>
          </div>
        </div>
      </div>
      <VideoPlayer playState={playState} setPlayState={setPlayState}/>
    </div>
  )
}

=======
import React, { useState } from 'react'
import Hero from '../../Components/Hero/Hero'
import Programs from '../../Components/Programs/Programs'
import Title from '../../Components/Title/Title'
import About from '../../Components/About/About'
import Campus from '../../Components/Campus/Campus'
import Testimonials from '../../Components/Testimonials/Testimonials'
import VideoPlayer from '../../Components/VideoPlayer/VideoPlayer'

const Home = () => {
  const [playState, setPlayState] = useState(false);
  
  return (
    <div>
      <Hero/>       
      <div className='container'> 
        <About setPlayState={setPlayState}/>    
      </div>
      <div className='programs-section'>
        <div className='programs-container'>
          <Title subTitle='Our Business' title='What We Offer'/>
          <div className='programs-intro'>
            <p>We deliver comprehensive technology solutions that drive business transformation. From cutting-edge software development to advanced AI implementations and robust infrastructure services, our expert team is dedicated to helping organizations thrive in the digital age through innovative, scalable, and secure technology solutions.</p>
          </div>
          <Programs/>
        </div>
      </div>
      <div className='news-section'>
        <div className='news-container'>
          <Title subTitle='News and Press' title='Our Journey, Captured and Shared.'/>
          <Campus/>
        </div>
      </div>
      <div className='cta-section'>
        <div className='cta-container'>
          <div className='cta-content'>
            <h2>Ready to Transform Your Business?</h2>
            <p>Let's discuss how our innovative technology solutions can drive your business forward. Get in touch with our expert team today.</p>
            <div className='cta-buttons'>
              <a href='/contact' className='btn primary-btn'>Get Started</a>
              <a href='/about' className='btn secondary-btn'>Learn More</a>
            </div>
          </div>
        </div>
      </div>
      <VideoPlayer playState={playState} setPlayState={setPlayState}/>
    </div>
  )
}

>>>>>>> 19a0cc8a0e1e05d5cacd38408e7a96772c676422
export default Home