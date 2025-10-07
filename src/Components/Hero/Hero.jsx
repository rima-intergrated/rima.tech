<<<<<<< HEAD
import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import './Hero.css'
import black_arrow from '../../assets/black_arrow.png'
import white_arrow from '../../assets/white_arrow.png'

const Hero = () => {
  const location = useLocation();
  const [heroView, setHeroView] = useState(() => {
    // Get initial view from localStorage or default to 0
    return parseInt(localStorage.getItem('heroView')) || 0;
  });
  const [isAnimating, setIsAnimating] = useState(false);
  const [nextView, setNextView] = useState(null);

  // Track navigation and toggle hero view when returning to homepage
  useEffect(() => {
    // Only toggle if user came from a different page
    const hasVisitedOtherPage = sessionStorage.getItem('hasVisitedOtherPage');
    
    if (location.pathname === '/' && hasVisitedOtherPage) {
      // User returned to homepage, toggle view with smooth transition
      const newView = heroView === 0 ? 1 : 0;
      setNextView(newView);
      setIsAnimating(true);
      
      setTimeout(() => {
        setHeroView(newView);
        setNextView(null);
        setIsAnimating(false);
      }, 800);
    } else if (location.pathname !== '/') {
      // Mark that user has visited another page
      sessionStorage.setItem('hasVisitedOtherPage', 'true');
    }
  }, [location.pathname, heroView]);

  const heroContent = [
    {
      // First Hero View - Original
      title: "From Data to Decisions — Instantly.",
      description: "Our cutting-edge technology empowers businesses to unlock deeper insights, streamline operations, and make smarter decisions at scale. Whether you're integrating complex systems or navigating real-time data, Rima delivers seamless intelligence that adapts to your workflow.",
      buttonText: "Explore more",
      buttonIcon: black_arrow,
      backgroundClass: "hero-bg-primary"
    },
    {
      // Second Hero View - Connectivity Focus
      title: "Meeting Growing Demand for Connectivity.",
      description: "In today's hyper-connected landscape, businesses require robust digital infrastructure that scales with their ambitions. We bridge the gap between emerging technologies and real-world applications, delivering comprehensive solutions that ensure seamless connectivity and reliable performance.",
      buttonText: "Get in touch",
      buttonIcon: white_arrow,
      backgroundClass: "hero-bg-secondary"
    }
  ];

  const currentHero = heroContent[heroView];

  const handleButtonClick = () => {
    if (heroView === 0) {
      // First view - navigate to about page
      window.location.href = '/about';
    } else {
      // Second view - navigate to contact page
      window.location.href = '/contact';
    }
  };

  const handleIndicatorClick = (index) => {
    if (!isAnimating && index !== heroView) {
      setNextView(index);
      setIsAnimating(true);
      
      setTimeout(() => {
        setHeroView(index);
        setNextView(null);
        setIsAnimating(false);
      }, 800);
    }
  };
  return (
    <div className={`hero container ${isAnimating ? 'hero-transitioning' : ''}`}>
      {/* Current Hero View */}
      <div className={`hero-view ${isAnimating ? 'hero-view-exit' : 'hero-view-active'} ${currentHero.backgroundClass}`}>
        <div className='hero-text'>
          <h1 className={`${isAnimating ? 'fade-out' : 'fade-in'} ${heroView === 0 ? 'data-decisions-title' : ''}`}>
            {currentHero.title}
          </h1>
          <p className={isAnimating ? 'fade-out' : 'fade-in'}>
            {currentHero.description}
          </p>
          <button 
            className={`btn ${heroView === 1 ? 'btn-light' : ''} ${isAnimating ? 'fade-out' : 'fade-in'}`}
            onClick={handleButtonClick}
          >
            {currentHero.buttonText}
            <img src={currentHero.buttonIcon} alt="arrow"/>
          </button>
        </div>
      </div>

      {/* Next Hero View (appears during transition) */}
      {nextView !== null && (
        <div className={`hero-view hero-view-enter ${heroContent[nextView].backgroundClass}`}>
          <div className='hero-text'>
            <h1 className={`fade-in ${nextView === 0 ? 'data-decisions-title' : ''}`}>
              {heroContent[nextView].title}
            </h1>
            <p className="fade-in">
              {heroContent[nextView].description}
            </p>
            <button 
              className={`btn ${nextView === 1 ? 'btn-light' : ''} fade-in`}
              onClick={handleButtonClick}
            >
              {heroContent[nextView].buttonText}
              <img src={heroContent[nextView].buttonIcon} alt="arrow"/>
            </button>
          </div>
        </div>
      )}
      
      {/* Hero View Indicators */}
      <div className="hero-indicators">
        <span 
          className={`indicator-dot ${heroView === 0 ? 'active' : ''}`}
          onClick={() => handleIndicatorClick(0)}
        ></span>
        <span 
          className={`indicator-dot ${heroView === 1 ? 'active' : ''}`}
          onClick={() => handleIndicatorClick(1)}
        ></span>
      </div>
    </div>
  )
}

=======
import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import './Hero.css'
import black_arrow from '../../assets/black_arrow.png'
import white_arrow from '../../assets/white_arrow.png'

const Hero = () => {
  const location = useLocation();
  const [heroView, setHeroView] = useState(() => {
    // Get initial view from localStorage or default to 0
    return parseInt(localStorage.getItem('heroView')) || 0;
  });
  const [isAnimating, setIsAnimating] = useState(false);
  const [nextView, setNextView] = useState(null);

  // Track navigation and toggle hero view when returning to homepage
  useEffect(() => {
    // Only toggle if user came from a different page
    const hasVisitedOtherPage = sessionStorage.getItem('hasVisitedOtherPage');
    
    if (location.pathname === '/' && hasVisitedOtherPage) {
      // User returned to homepage, toggle view with smooth transition
      const newView = heroView === 0 ? 1 : 0;
      setNextView(newView);
      setIsAnimating(true);
      
      setTimeout(() => {
        setHeroView(newView);
        setNextView(null);
        setIsAnimating(false);
      }, 800);
    } else if (location.pathname !== '/') {
      // Mark that user has visited another page
      sessionStorage.setItem('hasVisitedOtherPage', 'true');
    }
  }, [location.pathname, heroView]);

  const heroContent = [
    {
      // First Hero View - Original
      title: "From Data to Decisions — Instantly.",
      description: "Our cutting-edge technology empowers businesses to unlock deeper insights, streamline operations, and make smarter decisions at scale. Whether you're integrating complex systems or navigating real-time data, Rima delivers seamless intelligence that adapts to your workflow.",
      buttonText: "Explore more",
      buttonIcon: black_arrow,
      backgroundClass: "hero-bg-primary"
    },
    {
      // Second Hero View - Connectivity Focus
      title: "Meeting Growing Demand for Connectivity.",
      description: "In today's hyper-connected landscape, businesses require robust digital infrastructure that scales with their ambitions. We bridge the gap between emerging technologies and real-world applications, delivering comprehensive solutions that ensure seamless connectivity and reliable performance.",
      buttonText: "Get in touch",
      buttonIcon: white_arrow,
      backgroundClass: "hero-bg-secondary"
    }
  ];

  const currentHero = heroContent[heroView];

  const handleButtonClick = () => {
    if (heroView === 0) {
      // First view - navigate to about page
      window.location.href = '/about';
    } else {
      // Second view - navigate to contact page
      window.location.href = '/contact';
    }
  };

  const handleIndicatorClick = (index) => {
    if (!isAnimating && index !== heroView) {
      setNextView(index);
      setIsAnimating(true);
      
      setTimeout(() => {
        setHeroView(index);
        setNextView(null);
        setIsAnimating(false);
      }, 800);
    }
  };
  return (
    <div className={`hero container ${isAnimating ? 'hero-transitioning' : ''}`}>
      {/* Current Hero View */}
      <div className={`hero-view ${isAnimating ? 'hero-view-exit' : 'hero-view-active'} ${currentHero.backgroundClass}`}>
        <div className='hero-text'>
          <h1 className={`${isAnimating ? 'fade-out' : 'fade-in'} ${heroView === 0 ? 'data-decisions-title' : ''}`}>
            {currentHero.title}
          </h1>
          <p className={isAnimating ? 'fade-out' : 'fade-in'}>
            {currentHero.description}
          </p>
          <button 
            className={`btn ${heroView === 1 ? 'btn-light' : ''} ${isAnimating ? 'fade-out' : 'fade-in'}`}
            onClick={handleButtonClick}
          >
            {currentHero.buttonText}
            <img src={currentHero.buttonIcon} alt="arrow"/>
          </button>
        </div>
      </div>

      {/* Next Hero View (appears during transition) */}
      {nextView !== null && (
        <div className={`hero-view hero-view-enter ${heroContent[nextView].backgroundClass}`}>
          <div className='hero-text'>
            <h1 className={`fade-in ${nextView === 0 ? 'data-decisions-title' : ''}`}>
              {heroContent[nextView].title}
            </h1>
            <p className="fade-in">
              {heroContent[nextView].description}
            </p>
            <button 
              className={`btn ${nextView === 1 ? 'btn-light' : ''} fade-in`}
              onClick={handleButtonClick}
            >
              {heroContent[nextView].buttonText}
              <img src={heroContent[nextView].buttonIcon} alt="arrow"/>
            </button>
          </div>
        </div>
      )}
      
      {/* Hero View Indicators */}
      <div className="hero-indicators">
        <span 
          className={`indicator-dot ${heroView === 0 ? 'active' : ''}`}
          onClick={() => handleIndicatorClick(0)}
        ></span>
        <span 
          className={`indicator-dot ${heroView === 1 ? 'active' : ''}`}
          onClick={() => handleIndicatorClick(1)}
        ></span>
      </div>
    </div>
  )
}

>>>>>>> 19a0cc8a0e1e05d5cacd38408e7a96772c676422
export default Hero