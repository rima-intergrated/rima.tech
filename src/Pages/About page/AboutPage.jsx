<<<<<<< HEAD
import React from 'react'
import './AboutPage.css'
import AboutPageInformation from './AboutPageInformation'
import VisionMissionValues from './VisionMissionValues'
import startupImage from '../../assets/programs_1.jpg'
import enterpriseImage from '../../assets/datacentre.jpg'
import governmentImage from '../../assets/programs_2.jpg'

function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <div className='about-page container'>
        <div className="about-page-text">
          <h2>About Us</h2>        
        </div>
      </div>
      
      {/* About Information Section */}
      <div className='container'>
        <AboutPageInformation/>
      </div>
      
      {/* Vision Mission Values Section */}
      <VisionMissionValues/>
      
      {/* Our Customers Section */}
      <div className='our-customers-section'>
        <div className='container'>
          <div className="customers-content">
            <h2>Our Customers</h2>
            <p>We're proud to serve a diverse range of clients, from startups to enterprise organizations, helping them achieve their digital transformation goals.</p>
            
            <div className="customer-categories">
              <div className="customer-category">
                <div className="category-image">
                  <img src={startupImage} alt="Startups & SMEs" />
                </div>
                <div className="category-content">
                  <h3>Startups & SMEs</h3>
                  <p>Empowering emerging businesses with scalable technology solutions that grow with their ambitions.</p>
                  <ul>
                    <li>Custom software development</li>
                    <li>AI-powered automation</li>
                    <li>Cloud infrastructure setup</li>
                  </ul>
                </div>
              </div>
              
              <div className="customer-category">
                <div className="category-image">
                  <img src={enterpriseImage} alt="Enterprise Organizations" />
                </div>
                <div className="category-content">
                  <h3>Enterprise Organizations</h3>
                  <p>Transforming large-scale operations with enterprise-grade solutions and seamless integrations.</p>
                  <ul>
                    <li>Legacy system modernization</li>
                    <li>AI integration & optimization</li>
                    <li>Secure cloud migration</li>
                  </ul>
                </div>
              </div>
              
              <div className="customer-category">
                <div className="category-image">
                  <img src={governmentImage} alt="Government & NGOs" />
                </div>
                <div className="category-content">
                  <h3>Government & NGOs</h3>
                  <p>Supporting public sector initiatives with reliable, secure, and efficient technology solutions.</p>
                  <ul>
                    <li>Digital transformation projects</li>
                    <li>Data management systems</li>
                    <li>Citizen service platforms</li>
                  </ul>
                </div>
              </div>
            </div>            
          </div>
        </div>       
        
      </div>
      <div className="client-logos-section">
          <div className="client-logos-content">
            <h3>Trusted by Leading Organizations</h3>
            <div className="logos-grid">
              <div className="logo-item">
                <img src="../../assets/programmers.jpg" alt="Client Logo 1" />
              </div>
              <div className="logo-item">
                <img src="../../assets/infrastructure_services.jpg" alt="Client Logo 2" />
              </div>
              <div className="logo-item">
                <img src="../../assets/technical_services.jpg" alt="Client Logo 3" />
              </div>
              <div className="logo-item">
                <img src="../../assets/software_development.jpg" alt="Client Logo 4" />
              </div>
              <div className="logo-item">
                <img src="../../assets/datacentre.jpg" alt="Client Logo 5" />
              </div>
              <div className="logo-item">
                <img src="../../assets/programmers.jpg" alt="Client Logo 6" />
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

=======
import React from 'react'
import './AboutPage.css'
import AboutPageInformation from './AboutPageInformation'
import VisionMissionValues from './VisionMissionValues'
import startupImage from '../../assets/programs_1.jpg'
import enterpriseImage from '../../assets/datacentre.jpg'
import governmentImage from '../../assets/programs_2.jpg'

function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <div className='about-page container'>
        <div className="about-page-text">
          <h2>About Us</h2>        
        </div>
      </div>
      
      {/* About Information Section */}
      <div className='container'>
        <AboutPageInformation/>
      </div>
      
      {/* Vision Mission Values Section */}
      <VisionMissionValues/>
      
      {/* Our Customers Section */}
      <div className='our-customers-section'>
        <div className='container'>
          <div className="customers-content">
            <h2>Our Customers</h2>
            <p>We're proud to serve a diverse range of clients, from startups to enterprise organizations, helping them achieve their digital transformation goals.</p>
            
            <div className="customer-categories">
              <div className="customer-category">
                <div className="category-image">
                  <img src={startupImage} alt="Startups & SMEs" />
                </div>
                <div className="category-content">
                  <h3>Startups & SMEs</h3>
                  <p>Empowering emerging businesses with scalable technology solutions that grow with their ambitions.</p>
                  <ul>
                    <li>Custom software development</li>
                    <li>AI-powered automation</li>
                    <li>Cloud infrastructure setup</li>
                  </ul>
                </div>
              </div>
              
              <div className="customer-category">
                <div className="category-image">
                  <img src={enterpriseImage} alt="Enterprise Organizations" />
                </div>
                <div className="category-content">
                  <h3>Enterprise Organizations</h3>
                  <p>Transforming large-scale operations with enterprise-grade solutions and seamless integrations.</p>
                  <ul>
                    <li>Legacy system modernization</li>
                    <li>AI integration & optimization</li>
                    <li>Secure cloud migration</li>
                  </ul>
                </div>
              </div>
              
              <div className="customer-category">
                <div className="category-image">
                  <img src={governmentImage} alt="Government & NGOs" />
                </div>
                <div className="category-content">
                  <h3>Government & NGOs</h3>
                  <p>Supporting public sector initiatives with reliable, secure, and efficient technology solutions.</p>
                  <ul>
                    <li>Digital transformation projects</li>
                    <li>Data management systems</li>
                    <li>Citizen service platforms</li>
                  </ul>
                </div>
              </div>
            </div>            
          </div>
        </div>       
        
      </div>
      <div className="client-logos-section">
          <div className="client-logos-content">
            <h3>Trusted by Leading Organizations</h3>
            <div className="logos-grid">
              <div className="logo-item">
                <img src="../../assets/programmers.jpg" alt="Client Logo 1" />
              </div>
              <div className="logo-item">
                <img src="../../assets/infrastructure_services.jpg" alt="Client Logo 2" />
              </div>
              <div className="logo-item">
                <img src="../../assets/technical_services.jpg" alt="Client Logo 3" />
              </div>
              <div className="logo-item">
                <img src="../../assets/software_development.jpg" alt="Client Logo 4" />
              </div>
              <div className="logo-item">
                <img src="../../assets/datacentre.jpg" alt="Client Logo 5" />
              </div>
              <div className="logo-item">
                <img src="../../assets/programmers.jpg" alt="Client Logo 6" />
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

>>>>>>> 19a0cc8a0e1e05d5cacd38408e7a96772c676422
export default AboutPage