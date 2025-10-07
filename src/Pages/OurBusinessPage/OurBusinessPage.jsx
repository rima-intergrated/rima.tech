<<<<<<< HEAD
import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import './OurBusinessPage.css'
import softwareDev from '../../assets/software_development.jpg'
import programmers from '../../assets/programmers.jpg'
import infrastructure from '../../assets/infrastructure_services.jpg'

function OurBusinessPage() {
  const location = useLocation();

  useEffect(() => {
    const observerOptions = {
      threshold: 0.3,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, observerOptions);

    const images = document.querySelectorAll('.business-image img');
    images.forEach(img => observer.observe(img));

    return () => {
      images.forEach(img => observer.unobserve(img));
    };
  }, []);

  // Handle scrolling to specific section when navigated from Programs
  useEffect(() => {
    if (location.state?.scrollTo) {
      const timer = setTimeout(() => {
        const element = document.getElementById(location.state.scrollTo);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      
      return () => clearTimeout(timer);
    }
  }, [location.state]);

  return (
    <div>
      {/* Hero Section */}
      <div className='business-page-hero'>
        <div className="business-page-text">
          <h2>Our Business</h2>
          <p>Innovative solutions across Software Development, Artificial Intelligence, and Infrastructure Services</p>        
        </div>
      </div>
      
      {/* Business Areas Section */}
      <div className='container business-content'>
        <div className="business-intro">
          {/* <h2>What We Do</h2> */}
          <p>We are a technology company focused on delivering cutting-edge solutions that drive digital transformation. Our expertise spans three core areas that form the foundation of modern business technology.</p>
        </div>

        {/* AI Services Section */}
        <div className="business-section reverse" id="artificial-intelligence">
          <div className="business-container">
            <div className="business-text">
              <h3>Artificial Intelligence</h3>
              <p>Harness the power of AI to automate processes, gain insights, and enhance customer experiences. We specialize in AI assistant integrations and intelligent automation solutions.</p>
              <ul>
                <li>AI Assistant Integration</li>
                <li>Chatbot Development</li>
                <li>Machine Learning Solutions</li>
                <li>Process Automation</li>
                <li>Data Analytics & Insights</li>
              </ul>
            </div>
            <div className="business-image">
              <img src={programmers} alt="Artificial Intelligence - AI assistants and automation solutions" />
            </div>
          </div>
        </div>

        {/* Software Development Section */}
        <div className="business-section" id="software-development">
          <div className="business-text">
            <h3>Software Development</h3>
            <p>We create custom software solutions that transform how businesses operate. From web applications to mobile apps, our development team builds scalable, secure, and user-friendly applications tailored to your specific needs.</p>
            <ul>
              <li>Custom Web Applications</li>
              <li>Mobile App Development</li>
              <li>Enterprise Software Solutions</li>
              <li>API Development & Integration</li>
              <li>Database Design & Management</li>
            </ul>
          </div>
          <div className="business-image">
            <img src={softwareDev} alt="Software Development - Custom applications and enterprise solutions" />
          </div>
        </div>

        

        {/* Infrastructure Services Section */}
        <div className="business-section reverse" id="infrastructure-services">
          <div className="business-container">
            <div className="business-text">
              <h3>Infrastructure Services</h3>
              <p>Reliable, scalable infrastructure solutions that keep your business running smoothly. From hosting to data storage, we provide the backbone your digital operations need.</p>
              <ul>
                <li>Cloud Hosting Solutions</li>
                <li>Data Storage & Backup</li>
                <li>Network Infrastructure</li>
                <li>Security & Monitoring</li>
                <li>Technical Support</li>
              </ul>
            </div>
            <div className="business-image">
              <img src={infrastructure} alt="Infrastructure Services - Cloud hosting and data center solutions" />
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="business-cta">
          <h3>Ready to Transform Your Business?</h3>
          <p>Let's discuss how our solutions can drive your digital transformation forward.</p>
          <a href="/contact" className="btn dark-btn">Get Started</a>
        </div>
      </div>
    </div>
  )
}

=======
import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import './OurBusinessPage.css'
import softwareDev from '../../assets/software_development.jpg'
import programmers from '../../assets/programmers.jpg'
import infrastructure from '../../assets/infrastructure_services.jpg'

function OurBusinessPage() {
  const location = useLocation();

  useEffect(() => {
    const observerOptions = {
      threshold: 0.3,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, observerOptions);

    const images = document.querySelectorAll('.business-image img');
    images.forEach(img => observer.observe(img));

    return () => {
      images.forEach(img => observer.unobserve(img));
    };
  }, []);

  // Handle scrolling to specific section when navigated from Programs
  useEffect(() => {
    if (location.state?.scrollTo) {
      const timer = setTimeout(() => {
        const element = document.getElementById(location.state.scrollTo);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      
      return () => clearTimeout(timer);
    }
  }, [location.state]);

  return (
    <div>
      {/* Hero Section */}
      <div className='business-page-hero'>
        <div className="business-page-text">
          <h2>Our Business</h2>
          <p>Innovative solutions across Software Development, Artificial Intelligence, and Infrastructure Services</p>        
        </div>
      </div>
      
      {/* Business Areas Section */}
      <div className='container business-content'>
        <div className="business-intro">
          {/* <h2>What We Do</h2> */}
          <p>We are a technology company focused on delivering cutting-edge solutions that drive digital transformation. Our expertise spans three core areas that form the foundation of modern business technology.</p>
        </div>

        {/* AI Services Section */}
        <div className="business-section reverse" id="artificial-intelligence">
          <div className="business-container">
            <div className="business-text">
              <h3>Artificial Intelligence</h3>
              <p>Harness the power of AI to automate processes, gain insights, and enhance customer experiences. We specialize in AI assistant integrations and intelligent automation solutions.</p>
              <ul>
                <li>AI Assistant Integration</li>
                <li>Chatbot Development</li>
                <li>Machine Learning Solutions</li>
                <li>Process Automation</li>
                <li>Data Analytics & Insights</li>
              </ul>
            </div>
            <div className="business-image">
              <img src={programmers} alt="Artificial Intelligence - AI assistants and automation solutions" />
            </div>
          </div>
        </div>

        {/* Software Development Section */}
        <div className="business-section" id="software-development">
          <div className="business-text">
            <h3>Software Development</h3>
            <p>We create custom software solutions that transform how businesses operate. From web applications to mobile apps, our development team builds scalable, secure, and user-friendly applications tailored to your specific needs.</p>
            <ul>
              <li>Custom Web Applications</li>
              <li>Mobile App Development</li>
              <li>Enterprise Software Solutions</li>
              <li>API Development & Integration</li>
              <li>Database Design & Management</li>
            </ul>
          </div>
          <div className="business-image">
            <img src={softwareDev} alt="Software Development - Custom applications and enterprise solutions" />
          </div>
        </div>

        

        {/* Infrastructure Services Section */}
        <div className="business-section reverse" id="infrastructure-services">
          <div className="business-container">
            <div className="business-text">
              <h3>Infrastructure Services</h3>
              <p>Reliable, scalable infrastructure solutions that keep your business running smoothly. From hosting to data storage, we provide the backbone your digital operations need.</p>
              <ul>
                <li>Cloud Hosting Solutions</li>
                <li>Data Storage & Backup</li>
                <li>Network Infrastructure</li>
                <li>Security & Monitoring</li>
                <li>Technical Support</li>
              </ul>
            </div>
            <div className="business-image">
              <img src={infrastructure} alt="Infrastructure Services - Cloud hosting and data center solutions" />
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="business-cta">
          <h3>Ready to Transform Your Business?</h3>
          <p>Let's discuss how our solutions can drive your digital transformation forward.</p>
          <a href="/contact" className="btn dark-btn">Get Started</a>
        </div>
      </div>
    </div>
  )
}

>>>>>>> 19a0cc8a0e1e05d5cacd38408e7a96772c676422
export default OurBusinessPage