<<<<<<< HEAD
import React from 'react'
import { Link } from 'react-router-dom'
import './Campus.css'
import gallery_1 from '../../assets/gallery_1.jpg'
import technical_services from '../../assets/technical_services.jpg'
import datacentre from '../../assets/datacentre.jpg'
import programmers from '../../assets/programmers.jpg'
import infrastructure_services from '../../assets/infrastructure_services.jpg'
import white_arrow from '../../assets/white_arrow.png'

function Campus() {
  const stories = [
    {
      id: 1,
      image: technical_services,
      title: 'AI-Powered Analytics Platform',
      excerpt: 'Revolutionary artificial intelligence platform transforms how businesses analyze complex data patterns, delivering real-time insights.',
      category: 'Product Launch'
    },
    {
      id: 2,
      image: datacentre,
      title: 'Quantum Computing Breakthrough',
      excerpt: 'RIMA Intelligence achieves milestone in quantum algorithm optimization, revolutionizing cryptographic security standards.',
      category: 'Research & Development'
    },
    {
      id: 3,
      image: programmers,
      title: 'Digital Literacy Program Success',
      excerpt: 'Community outreach initiative reaches 10,000 students, providing technology education to underserved communities.',
      category: 'Corporate Social Responsibility'
    },
    {
      id: 4,
      image: infrastructure_services,
      title: 'Next-Gen Cloud Infrastructure',
      excerpt: 'Sustainable, high-performance cloud solutions designed for enterprise applications with zero downtime guarantee.',
      category: 'Infrastructure Innovation'
    }
  ]

  return (
    <div className='campus'>
      <div className="gallery">
        {stories.map((story, index) => (
          <div key={story.id} className={`gallery-item story-${index + 1}`}>
            <div className="image-container">
              <img src={story.image} alt={story.title}/>
              <div className="story-overlay">
                <div className="story-content">
                  <span className="story-category">{story.category}</span>
                  <h3 className="story-title">{story.title}</h3>
                  <p className="story-excerpt">{story.excerpt}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Link 
        to="/news" 
        className='btn dark-btn'
        onClick={() => {
          // Scroll to top when navigating to news page
          setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }, 100);
        }}
      >
        See more here<img src={white_arrow} alt=''/>
      </Link>
    </div>
  )
}

=======
import React from 'react'
import { Link } from 'react-router-dom'
import './Campus.css'
import gallery_1 from '../../assets/gallery_1.jpg'
import technical_services from '../../assets/technical_services.jpg'
import datacentre from '../../assets/datacentre.jpg'
import programmers from '../../assets/programmers.jpg'
import infrastructure_services from '../../assets/infrastructure_services.jpg'
import white_arrow from '../../assets/white_arrow.png'

function Campus() {
  const stories = [
    {
      id: 1,
      image: technical_services,
      title: 'AI-Powered Analytics Platform',
      excerpt: 'Revolutionary artificial intelligence platform transforms how businesses analyze complex data patterns, delivering real-time insights.',
      category: 'Product Launch'
    },
    {
      id: 2,
      image: datacentre,
      title: 'Quantum Computing Breakthrough',
      excerpt: 'RIMA Intelligence achieves milestone in quantum algorithm optimization, revolutionizing cryptographic security standards.',
      category: 'Research & Development'
    },
    {
      id: 3,
      image: programmers,
      title: 'Digital Literacy Program Success',
      excerpt: 'Community outreach initiative reaches 10,000 students, providing technology education to underserved communities.',
      category: 'Corporate Social Responsibility'
    },
    {
      id: 4,
      image: infrastructure_services,
      title: 'Next-Gen Cloud Infrastructure',
      excerpt: 'Sustainable, high-performance cloud solutions designed for enterprise applications with zero downtime guarantee.',
      category: 'Infrastructure Innovation'
    }
  ]

  return (
    <div className='campus'>
      <div className="gallery">
        {stories.map((story, index) => (
          <div key={story.id} className={`gallery-item story-${index + 1}`}>
            <div className="image-container">
              <img src={story.image} alt={story.title}/>
              <div className="story-overlay">
                <div className="story-content">
                  <span className="story-category">{story.category}</span>
                  <h3 className="story-title">{story.title}</h3>
                  <p className="story-excerpt">{story.excerpt}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Link 
        to="/news" 
        className='btn dark-btn'
        onClick={() => {
          // Scroll to top when navigating to news page
          setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }, 100);
        }}
      >
        See more here<img src={white_arrow} alt=''/>
      </Link>
    </div>
  )
}

>>>>>>> 19a0cc8a0e1e05d5cacd38408e7a96772c676422
export default Campus