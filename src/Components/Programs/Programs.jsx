<<<<<<< HEAD
import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Programs.css'
import program_3 from '../../assets/programs_3.jpg'
import program_4 from '../../assets/programs_4.jpg'
import program_5 from '../../assets/programs_5.jpg'
import software_development from '../../assets/software_development.jpg'
import infrastructure_services from '../../assets/infrastructure_services.jpg'
import technical_services from '../../assets/technical_services.jpg'

const Programs = () => {
  const navigate = useNavigate();

  const handleReadMore = (sectionId) => {
    navigate('/business', { state: { scrollTo: sectionId } });
  };
  return (
    <div className='programs'>
      <div className='program'>
        <img src={technical_services} alt='Artificial Intelligence'/>
        <div className="caption">
          <div className="service-info">
            <h3>Artificial Intelligence</h3>
            <p>Transform your business with AI-powered solutions. Machine learning, data analytics, and intelligent automation services.</p>
            <button 
              className="read-more-btn"
              onClick={() => handleReadMore('artificial-intelligence')}
            >
              Read More
            </button>
          </div>
        </div>
      </div>
      
      <div className='program'>
        <img src={software_development} alt='Software Development'/>
        <div className="caption">
          <div className="service-info">
            <h3>Software Development</h3>
            <p>Custom software solutions tailored to your business needs. From web applications to mobile apps, we deliver cutting-edge technology.</p>
            <button 
              className="read-more-btn"
              onClick={() => handleReadMore('software-development')}
            >
              Read More
            </button>
          </div>
        </div>
      </div>
      
      <div className='program'>
        <img src={infrastructure_services} alt='Infrastructure Services'/>
        <div className="caption">
          <div className="service-info">
            <h3>Infrastructure Services</h3>
            <p>Robust IT infrastructure solutions including cloud services, network management, and cybersecurity for your enterprise.</p>
            <button 
              className="read-more-btn"
              onClick={() => handleReadMore('infrastructure-services')}
            >
              Read More
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

=======
import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Programs.css'
import program_3 from '../../assets/programs_3.jpg'
import program_4 from '../../assets/programs_4.jpg'
import program_5 from '../../assets/programs_5.jpg'
import software_development from '../../assets/software_development.jpg'
import infrastructure_services from '../../assets/infrastructure_services.jpg'
import technical_services from '../../assets/technical_services.jpg'

const Programs = () => {
  const navigate = useNavigate();

  const handleReadMore = (sectionId) => {
    navigate('/business', { state: { scrollTo: sectionId } });
  };
  return (
    <div className='programs'>
      <div className='program'>
        <img src={technical_services} alt='Artificial Intelligence'/>
        <div className="caption">
          <div className="service-info">
            <h3>Artificial Intelligence</h3>
            <p>Transform your business with AI-powered solutions. Machine learning, data analytics, and intelligent automation services.</p>
            <button 
              className="read-more-btn"
              onClick={() => handleReadMore('artificial-intelligence')}
            >
              Read More
            </button>
          </div>
        </div>
      </div>
      
      <div className='program'>
        <img src={software_development} alt='Software Development'/>
        <div className="caption">
          <div className="service-info">
            <h3>Software Development</h3>
            <p>Custom software solutions tailored to your business needs. From web applications to mobile apps, we deliver cutting-edge technology.</p>
            <button 
              className="read-more-btn"
              onClick={() => handleReadMore('software-development')}
            >
              Read More
            </button>
          </div>
        </div>
      </div>
      
      <div className='program'>
        <img src={infrastructure_services} alt='Infrastructure Services'/>
        <div className="caption">
          <div className="service-info">
            <h3>Infrastructure Services</h3>
            <p>Robust IT infrastructure solutions including cloud services, network management, and cybersecurity for your enterprise.</p>
            <button 
              className="read-more-btn"
              onClick={() => handleReadMore('infrastructure-services')}
            >
              Read More
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

>>>>>>> 19a0cc8a0e1e05d5cacd38408e7a96772c676422
export default Programs