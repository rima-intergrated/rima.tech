<<<<<<< HEAD
import React, { useState, useEffect } from 'react'
import './NewsPage.css'
import technicalServices from '../../assets/technical_services.jpg'
import datacentre from '../../assets/datacentre.jpg'
import programmers from '../../assets/programmers.jpg'
import infrastructureServices from '../../assets/infrastructure_services.jpg'
import softwareDevelopment from '../../assets/software_development.jpg'
import aboutImage from '../../assets/about_image.jpg'
import programs1 from '../../assets/programs_1.jpg'
import programs2 from '../../assets/programs_2.jpg'
import programs3 from '../../assets/programs_3.jpg'
import programs4 from '../../assets/programs_4.jpg'
import programs5 from '../../assets/programs_5.jpg'
import image06 from '../../assets/image06.jpg'
import image08 from '../../assets/image08.jpg'
import image10 from '../../assets/image10.jpg'
import image11 from '../../assets/image11.jpg'
import ceo from '../../assets/ceo.jpg'
import kevin from '../../assets/kevin.jpg'

const NewsPage = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [animatedCards, setAnimatedCards] = useState([])
  const [selectedArticle, setSelectedArticle] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  // Newsletter state
  const [email, setEmail] = useState('')
  const [isSubscribing, setIsSubscribing] = useState(false)
  const [subscriptionMessage, setSubscriptionMessage] = useState('')
  const [subscriptionStatus, setSubscriptionStatus] = useState('') // 'success', 'error', or ''

  const openModal = (article) => {
    setSelectedArticle(article)
    setIsModalOpen(true)
    document.body.style.overflow = 'hidden' // Prevent background scrolling
  }

  const closeModal = () => {
    setSelectedArticle(null)
    setIsModalOpen(false)
    document.body.style.overflow = 'unset' // Restore scrolling
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardId = entry.target.dataset.cardId
            setAnimatedCards(prev => [...prev, cardId])
          }
        })
      },
      { threshold: 0.1 }
    )

    const cards = document.querySelectorAll('.news-card')
    cards.forEach(card => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  // Close modal on ESC key press
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape') {
        closeModal()
      }
    }

    if (isModalOpen) {
      document.addEventListener('keydown', handleEscKey)
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey)
    }
  }, [isModalOpen])

  const newsData = [
    {
      id: 1,
      category: 'product',
      title: 'Revolutionary AI-Powered Analytics Platform Launched',
      excerpt: 'Our latest artificial intelligence platform transforms how businesses analyze and interpret complex data patterns, delivering insights in real-time.',
      content: 'RIMA Intelligence proudly announces the launch of our groundbreaking AI-powered analytics platform, representing a quantum leap in data analysis technology. This revolutionary system combines advanced machine learning algorithms with intuitive user interfaces to deliver unprecedented insights in real-time.\n\nThe platform leverages cutting-edge neural networks and natural language processing to automatically identify patterns, trends, and anomalies across vast datasets. Users can now generate comprehensive reports, predictive models, and actionable recommendations with just a few clicks.\n\nKey features include automated data cleaning, intelligent visualization suggestions, and seamless integration with existing enterprise systems. The platform supports multiple data formats and can process structured and unstructured data from various sources including databases, APIs, and cloud storage.\n\n"This platform represents the culmination of three years of intensive research and development," said our Chief Technology Officer. "We\'ve essentially democratized advanced analytics, making sophisticated data science accessible to business users regardless of their technical background."\n\nEarly adopters have reported productivity improvements of up to 300% in their data analysis workflows, with significantly reduced time-to-insight across all business functions.',
      date: '2025-10-05',
      image: technicalServices,
      featured: true,
      readTime: '4 min read',
      author: 'Sarah Chen, Product Manager'
    },
    {
      id: 2,
      category: 'development',
      title: 'Quantum Computing Research Breakthrough',
      excerpt: 'RIMA Intelligence achieves significant milestone in quantum algorithm optimization, potentially revolutionizing cryptographic security.',
      content: 'In a groundbreaking achievement that could reshape the future of computing and cybersecurity, RIMA Intelligence research team has successfully developed a novel quantum algorithm optimization technique that dramatically improves computational efficiency.\n\nThe breakthrough centers on a new approach to quantum error correction that reduces decoherence rates by up to 85%, effectively extending quantum coherence times far beyond current industry standards. This advancement brings practical quantum computing applications significantly closer to reality.\n\n"What we\'ve accomplished here isn\'t just an incremental improvement," explained Dr. Michael Rodriguez, Lead Quantum Researcher. "We\'ve fundamentally changed how quantum systems maintain stability, opening doors to applications we previously thought were decades away."\n\nThe implications for cryptographic security are particularly profound. Current encryption methods that would take classical computers millions of years to break could potentially be solved in hours using quantum systems with our optimization techniques.\n\nHowever, RIMA Intelligence is equally committed to developing quantum-resistant encryption methods, ensuring that as quantum computing capabilities advance, data security evolves in parallel. Our research team is already working on next-generation cryptographic protocols designed to withstand quantum attacks.\n\nThis breakthrough positions RIMA Intelligence at the forefront of the quantum revolution, with potential applications spanning financial modeling, drug discovery, climate simulation, and artificial intelligence.',
      date: '2025-10-03',
      image: datacentre,
      featured: false,
      readTime: '6 min read',
      author: 'Dr. Michael Rodriguez, Lead Quantum Researcher'
    },
    {
      id: 3,
      category: 'csr',
      title: 'Digital Literacy Program Reaches 10,000 Students',
      excerpt: 'Our community outreach initiative successfully provides technology education to underserved communities across the region.',
      content: 'RIMA Intelligence celebrates a major milestone in our commitment to digital equity as our comprehensive Digital Literacy Program officially reaches 10,000 students across underserved communities in the region.\n\nLaunched two years ago, the program provides free computer training, coding workshops, and digital citizenship education to students who might otherwise lack access to quality technology education. The initiative operates in partnership with 45 schools and community centers across urban and rural areas.\n\n"Every child deserves the opportunity to develop digital skills that are essential in today\'s world," said Maria Santos, Director of Community Outreach. "This program isn\'t just about teaching technology – it\'s about opening doors to future opportunities and breaking down barriers to educational equity."\n\nThe curriculum covers fundamental computer skills, internet safety, basic programming concepts, and digital content creation. Advanced tracks include web development, mobile app creation, and introduction to artificial intelligence concepts.\n\nProgram participants have achieved remarkable outcomes, with 78% reporting increased confidence in using technology and 65% expressing interest in pursuing STEM careers. Several program graduates have gone on to win regional coding competitions and secure technology internships.\n\nLooking ahead, RIMA Intelligence plans to expand the program to reach 15,000 additional students over the next two years, with new focuses on cybersecurity awareness and emerging technologies like virtual reality and machine learning.',
      date: '2025-10-01',
      image: programmers,
      featured: false,
      readTime: '3 min read',
      author: 'Maria Santos, Director of Community Outreach'
    },
    {
      id: 4,
      category: 'product',
      title: 'Next-Generation Cloud Infrastructure Unveiled',
      excerpt: 'Introducing our sustainable, high-performance cloud solutions designed for enterprise-scale applications with zero downtime guarantee.',
      content: 'RIMA Intelligence unveils its next-generation cloud infrastructure platform, setting new industry standards for performance, sustainability, and reliability. This comprehensive solution offers enterprise-grade capabilities with an unprecedented zero-downtime guarantee.\n\nBuilt on a foundation of renewable energy and cutting-edge hardware optimization, our cloud infrastructure reduces energy consumption by 40% compared to traditional data centers while delivering superior performance metrics.\n\nThe platform features advanced auto-scaling capabilities, intelligent load balancing, and predictive maintenance systems that ensure optimal performance under any workload condition.',
      date: '2025-09-28',
      image: infrastructureServices,
      featured: false,
      readTime: '5 min read',
      author: 'James Wilson, Cloud Architecture Lead'
    },
    {
      id: 5,
      category: 'development',
      title: 'Strategic Partnership with Global Tech Leaders',
      excerpt: 'RIMA Intelligence forms strategic alliances with industry pioneers to accelerate innovation in artificial intelligence and machine learning.',
      content: 'RIMA Intelligence announces groundbreaking strategic partnerships with three leading global technology companies, creating a powerful ecosystem for accelerated innovation in artificial intelligence and machine learning.\n\nThese partnerships will enable collaborative research initiatives, shared technology development, and expanded market reach across multiple continents. The alliances represent a combined investment of over $50 million in joint research and development projects.\n\nKey focus areas include advancing natural language processing capabilities, developing more efficient neural network architectures, and creating industry-specific AI solutions.',
      date: '2025-09-25',
      image: softwareDevelopment,
      featured: false,
      readTime: '4 min read',
      author: 'Dr. Lisa Park, VP of Strategic Partnerships'
    },
    {
      id: 6,
      category: 'csr',
      title: 'Green Technology Initiative Reduces Carbon Footprint by 40%',
      excerpt: 'Our comprehensive sustainability program achieves remarkable environmental impact reduction through innovative green computing solutions.',
      content: 'RIMA Intelligence\'s comprehensive Green Technology Initiative has achieved a remarkable 40% reduction in our corporate carbon footprint, setting new benchmarks for environmental responsibility in the technology sector.\n\nThe initiative encompasses renewable energy adoption, server optimization, sustainable software development practices, and innovative cooling technologies that dramatically reduce energy consumption across all operations.\n\nThis achievement demonstrates that technological advancement and environmental stewardship can work hand in hand to create a more sustainable future.',
      date: '2025-09-22',
      image: aboutImage,
      featured: false,
      readTime: '7 min read',
      author: 'Elena Rodriguez, Sustainability Director'
    },
    {
      id: 7,
      category: 'product',
      title: 'Advanced Cybersecurity Suite Protects 500+ Enterprises',
      excerpt: 'Our cutting-edge security platform successfully safeguards critical business infrastructure against evolving cyber threats.',
      content: 'RIMA Intelligence\'s Advanced Cybersecurity Suite now protects over 500 enterprise clients worldwide, demonstrating exceptional effectiveness against sophisticated cyber threats and establishing new standards for digital security.\n\nThe platform utilizes AI-powered threat detection, behavioral analysis, and real-time response capabilities to identify and neutralize security risks before they can impact business operations.',
      date: '2025-09-20',
      image: programs1,
      featured: false,
      readTime: '5 min read',
      author: 'Robert Kim, Security Solutions Lead'
    },
    {
      id: 8,
      category: 'development',
      title: 'Innovation Lab Expands to Three New Locations',
      excerpt: 'RIMA Intelligence opens state-of-the-art research facilities to accelerate breakthrough technologies and foster collaboration.',
      content: 'RIMA Intelligence announces the expansion of our Innovation Lab network with three new state-of-the-art research facilities strategically located to foster collaboration and accelerate breakthrough technology development.\n\nThese facilities will focus on emerging technologies including quantum computing, advanced AI research, and sustainable technology solutions, bringing our total research capacity to over 200 scientists and engineers.',
      date: '2025-09-18',
      image: programs2,
      featured: false,
      readTime: '3 min read',
      author: 'Dr. Amanda Foster, Research Director'
    },
    {
      id: 9,
      category: 'csr',
      title: 'Community Technology Center Opens in Downtown',
      excerpt: 'New facility provides free computer access and training to bridge the digital divide in underserved neighborhoods.',
      content: 'RIMA Intelligence proudly opens a new Community Technology Center in the heart of downtown, providing free computer access, internet connectivity, and technology training to bridge the digital divide in underserved neighborhoods.',
      date: '2025-09-15',
      image: programs3,
      featured: false,
      readTime: '4 min read',
      author: 'Carlos Martinez, Community Programs Manager'
    },
    {
      id: 10,
      category: 'product',
      title: 'Machine Learning Platform Wins Industry Award',
      excerpt: 'RIMA Intelligence receives recognition for excellence in artificial intelligence innovation and practical business applications.',
      content: 'RIMA Intelligence\'s Machine Learning Platform receives the prestigious "Innovation Excellence Award" for outstanding achievements in artificial intelligence development and practical business applications.',
      date: '2025-09-12',
      image: programs4,
      featured: false,
      readTime: '3 min read',
      author: 'Jennifer Liu, Product Marketing Director'
    },
    {
      id: 11,
      category: 'development',
      title: 'New Research Partnership with Leading Universities',
      excerpt: 'Collaboration with top academic institutions accelerates breakthrough research in quantum computing and AI ethics.',
      content: 'RIMA Intelligence establishes groundbreaking research partnerships with five leading universities to accelerate breakthrough research in quantum computing applications and artificial intelligence ethics frameworks.',
      date: '2025-09-10',
      image: programs5,
      featured: false,
      readTime: '5 min read',
      author: 'Dr. Patricia Wong, Academic Relations Director'
    },
    {
      id: 12,
      category: 'csr',
      title: 'STEM Education Initiative Impacts 50+ Schools',
      excerpt: 'Our comprehensive educational program brings cutting-edge technology training directly to students and educators.',
      content: 'RIMA Intelligence\'s STEM Education Initiative successfully expands to impact over 50 schools, bringing cutting-edge technology training, coding bootcamps, and AI literacy programs directly to students and educators.',
      date: '2025-09-08',
      image: image06,
      featured: false,
      readTime: '6 min read',
      author: 'David Chen, Education Outreach Coordinator'
    },
    {
      id: 13,
      category: 'product',
      title: 'Cloud Security Platform Achieves SOC 2 Certification',
      excerpt: 'Industry-leading security standards validation ensures enterprise-grade protection for all client data and operations.',
      content: 'RIMA Intelligence\'s Cloud Security Platform achieves SOC 2 Type II certification, validating our commitment to industry-leading security standards and ensuring enterprise-grade protection for all client data and operations.',
      date: '2025-09-05',
      image: image08,
      featured: false,
      readTime: '4 min read',
      author: 'Michael Thompson, Compliance Director'
    },
    {
      id: 14,
      category: 'development',
      title: 'CEO Keynotes at Global Technology Summit',
      excerpt: 'RIMA Intelligence leadership shares vision for the future of artificial intelligence and sustainable technology solutions.',
      content: 'RIMA Intelligence CEO delivers keynote address at the Global Technology Summit, sharing our vision for the future of artificial intelligence, sustainable technology solutions, and the role of technology in addressing global challenges.',
      date: '2025-09-03',
      image: ceo,
      featured: false,
      readTime: '7 min read',
      author: 'Communications Team'
    },
    {
      id: 15,
      category: 'csr',
      title: 'Environmental Impact Report Shows 60% Efficiency Gain',
      excerpt: 'Annual sustainability report demonstrates significant progress in reducing environmental footprint through green technology.',
      content: 'RIMA Intelligence\'s annual Environmental Impact Report reveals a remarkable 60% efficiency gain in our operations, demonstrating significant progress in reducing our environmental footprint through innovative green technology solutions and sustainable business practices.',
      date: '2025-09-01',
      image: image10,
      featured: false,
      readTime: '5 min read',
      author: 'Sustainability Team'
    }
  ]

  const filterCategories = [
    { key: 'all', label: 'All News' },
    { key: 'product', label: 'Product Launches' },
    { key: 'development', label: 'Company Development' },
    { key: 'csr', label: 'CSR & Community' }
  ]

  const filteredNews = activeFilter === 'all' 
    ? newsData 
    : newsData.filter(item => item.category === activeFilter)

  const featuredNews = newsData.find(item => item.featured)
  const regularNews = filteredNews.filter(item => !item.featured)

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  const getCategoryColor = (category) => {
    const colors = {
      product: '#00d082',
      development: '#007acc',
      csr: '#ff6b6b'
    }
    return colors[category] || '#00d082'
  }

  // Newsletter functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleEmailChange = (e) => {
    setEmail(e.target.value)
    // Clear previous messages when user starts typing
    if (subscriptionMessage) {
      setSubscriptionMessage('')
      setSubscriptionStatus('')
    }
  }

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault()
    
    // Validate email
    if (!email.trim()) {
      setSubscriptionMessage('Please enter your email address')
      setSubscriptionStatus('error')
      return
    }

    if (!validateEmail(email)) {
      setSubscriptionMessage('Please enter a valid email address')
      setSubscriptionStatus('error')
      return
    }

    setIsSubscribing(true)
    setSubscriptionMessage('')

    try {
      // Create FormData for Web3Forms API
      const formData = new FormData()
      formData.append("access_key", "8f3bd8f4-57a3-4a6c-9bfc-ee63ba778c52")
      formData.append("email", email)
      formData.append("subject", "Newsletter Subscription")
      formData.append("message", `Newsletter subscription request from: ${email}`)
      formData.append("from_name", "RIMA Intelligence Newsletter")

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      })

      const data = await response.json()

      if (data.success) {
        setSubscriptionMessage('Thank you! You\'ve been successfully subscribed to our newsletter.')
        setSubscriptionStatus('success')
        setEmail('') // Clear the form
        
        // Clear success message after 5 seconds
        setTimeout(() => {
          setSubscriptionMessage('')
          setSubscriptionStatus('')
        }, 5000)
      } else {
        console.log("Newsletter subscription error", data)
        setSubscriptionMessage('Something went wrong. Please try again later.')
        setSubscriptionStatus('error')
      }
      
    } catch (error) {
      console.log("Newsletter subscription error", error)
      setSubscriptionMessage('Something went wrong. Please try again later.')
      setSubscriptionStatus('error')
    } finally {
      setIsSubscribing(false)
    }
  }

  return (
    <div className="news-page">
      {/* Hero Section */}
      <div className="news-hero">
        <div className="news-hero-content">
          <h1>News & Press</h1>
          <p>Stay updated with the latest developments, innovations, and stories from RIMA Intelligence</p>
        </div>
      </div>

      {/* Filter Section */}
      <div className="news-filters">
        <div className="container">
          <div className="filter-buttons">
            {filterCategories.map(category => (
              <button
                key={category.key}
                className={`filter-btn ${activeFilter === category.key ? 'active' : ''}`}
                onClick={() => setActiveFilter(category.key)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Article */}
      {activeFilter === 'all' && featuredNews && (
        <div className="featured-section">
          <div className="container">
            <div className="featured-article">
              <div className="featured-image">
                <img src={featuredNews.image} alt={featuredNews.title} />
                <div className="featured-overlay">
                  <span className="featured-badge">Featured</span>
                  <span 
                    className="category-tag"
                    style={{ backgroundColor: getCategoryColor(featuredNews.category) }}
                  >
                    {featuredNews.category.toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="featured-content">
                <div className="featured-meta">
                  <span className="date">{formatDate(featuredNews.date)}</span>
                  <span className="read-time">{featuredNews.readTime}</span>
                </div>
                <h2>{featuredNews.title}</h2>
                <p>{featuredNews.excerpt}</p>
                <button className="read-more-btn" onClick={() => openModal(featuredNews)}>Read Full Article</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* News Grid */}
      <div className="news-grid-section">
        <div className="container">
          <div className="news-grid">
            {regularNews.map(article => (
              <div 
                key={article.id}
                className={`news-card ${animatedCards.includes(article.id.toString()) ? 'animate' : ''}`}
                data-card-id={article.id}
              >
                <div className="card-image">
                  <img src={article.image} alt={article.title} />
                  <div className="card-overlay">
                    <span 
                      className="category-tag"
                      style={{ backgroundColor: getCategoryColor(article.category) }}
                    >
                      {article.category.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="card-content">
                  <div className="card-meta">
                    <span className="date">{formatDate(article.date)}</span>
                    <span className="read-time">{article.readTime}</span>
                  </div>
                  <h3>{article.title}</h3>
                  <p>{article.excerpt}</p>
                  <a href="#" className="read-more-link" onClick={(e) => { e.preventDefault(); openModal(article); }}>Read More →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Subscription */}
      <div className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h3>Stay Informed</h3>
              <p>Subscribe to our newsletter and never miss important updates about our latest innovations and developments.</p>
            </div>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <div className="form-group">
                <input 
                  type="email" 
                  value={email}
                  onChange={handleEmailChange}
                  placeholder="Enter your email address"
                  disabled={isSubscribing}
                  className={subscriptionStatus === 'error' ? 'error' : ''}
                />
                <button 
                  type="submit" 
                  disabled={isSubscribing}
                  className={`subscribe-btn ${isSubscribing ? 'loading' : ''}`}
                >
                  {isSubscribing ? 'Subscribing...' : 'Subscribe'}
                </button>
              </div>
              {subscriptionMessage && (
                <div className={`subscription-message ${subscriptionStatus}`}>
                  {subscriptionMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Article Modal */}
      {isModalOpen && selectedArticle && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-meta">
                <span 
                  className="category-tag"
                  style={{ backgroundColor: getCategoryColor(selectedArticle.category) }}
                >
                  {selectedArticle.category.toUpperCase()}
                </span>
                <span className="modal-date">{formatDate(selectedArticle.date)}</span>
                <span className="modal-read-time">{selectedArticle.readTime}</span>
              </div>
              <button className="modal-close" onClick={closeModal}>×</button>
            </div>
            
            <div className="modal-image">
              <img src={selectedArticle.image} alt={selectedArticle.title} />
            </div>
            
            <div className="modal-body">
              <h1>{selectedArticle.title}</h1>
              {selectedArticle.author && (
                <p className="modal-author">By {selectedArticle.author}</p>
              )}
              <div className="modal-content-text">
                {selectedArticle.content.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

=======
import React, { useState, useEffect } from 'react'
import './NewsPage.css'
import technicalServices from '../../assets/technical_services.jpg'
import datacentre from '../../assets/datacentre.jpg'
import programmers from '../../assets/programmers.jpg'
import infrastructureServices from '../../assets/infrastructure_services.jpg'
import softwareDevelopment from '../../assets/software_development.jpg'
import aboutImage from '../../assets/about_image.jpg'
import programs1 from '../../assets/programs_1.jpg'
import programs2 from '../../assets/programs_2.jpg'
import programs3 from '../../assets/programs_3.jpg'
import programs4 from '../../assets/programs_4.jpg'
import programs5 from '../../assets/programs_5.jpg'
import image06 from '../../assets/image06.jpg'
import image08 from '../../assets/image08.jpg'
import image10 from '../../assets/image10.jpg'
import image11 from '../../assets/image11.jpg'
import ceo from '../../assets/ceo.jpg'
import kevin from '../../assets/kevin.jpg'

const NewsPage = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [animatedCards, setAnimatedCards] = useState([])
  const [selectedArticle, setSelectedArticle] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  // Newsletter state
  const [email, setEmail] = useState('')
  const [isSubscribing, setIsSubscribing] = useState(false)
  const [subscriptionMessage, setSubscriptionMessage] = useState('')
  const [subscriptionStatus, setSubscriptionStatus] = useState('') // 'success', 'error', or ''

  const openModal = (article) => {
    setSelectedArticle(article)
    setIsModalOpen(true)
    document.body.style.overflow = 'hidden' // Prevent background scrolling
  }

  const closeModal = () => {
    setSelectedArticle(null)
    setIsModalOpen(false)
    document.body.style.overflow = 'unset' // Restore scrolling
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardId = entry.target.dataset.cardId
            setAnimatedCards(prev => [...prev, cardId])
          }
        })
      },
      { threshold: 0.1 }
    )

    const cards = document.querySelectorAll('.news-card')
    cards.forEach(card => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  // Close modal on ESC key press
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape') {
        closeModal()
      }
    }

    if (isModalOpen) {
      document.addEventListener('keydown', handleEscKey)
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey)
    }
  }, [isModalOpen])

  const newsData = [
    {
      id: 1,
      category: 'product',
      title: 'Revolutionary AI-Powered Analytics Platform Launched',
      excerpt: 'Our latest artificial intelligence platform transforms how businesses analyze and interpret complex data patterns, delivering insights in real-time.',
      content: 'RIMA Intelligence proudly announces the launch of our groundbreaking AI-powered analytics platform, representing a quantum leap in data analysis technology. This revolutionary system combines advanced machine learning algorithms with intuitive user interfaces to deliver unprecedented insights in real-time.\n\nThe platform leverages cutting-edge neural networks and natural language processing to automatically identify patterns, trends, and anomalies across vast datasets. Users can now generate comprehensive reports, predictive models, and actionable recommendations with just a few clicks.\n\nKey features include automated data cleaning, intelligent visualization suggestions, and seamless integration with existing enterprise systems. The platform supports multiple data formats and can process structured and unstructured data from various sources including databases, APIs, and cloud storage.\n\n"This platform represents the culmination of three years of intensive research and development," said our Chief Technology Officer. "We\'ve essentially democratized advanced analytics, making sophisticated data science accessible to business users regardless of their technical background."\n\nEarly adopters have reported productivity improvements of up to 300% in their data analysis workflows, with significantly reduced time-to-insight across all business functions.',
      date: '2025-10-05',
      image: technicalServices,
      featured: true,
      readTime: '4 min read',
      author: 'Sarah Chen, Product Manager'
    },
    {
      id: 2,
      category: 'development',
      title: 'Quantum Computing Research Breakthrough',
      excerpt: 'RIMA Intelligence achieves significant milestone in quantum algorithm optimization, potentially revolutionizing cryptographic security.',
      content: 'In a groundbreaking achievement that could reshape the future of computing and cybersecurity, RIMA Intelligence research team has successfully developed a novel quantum algorithm optimization technique that dramatically improves computational efficiency.\n\nThe breakthrough centers on a new approach to quantum error correction that reduces decoherence rates by up to 85%, effectively extending quantum coherence times far beyond current industry standards. This advancement brings practical quantum computing applications significantly closer to reality.\n\n"What we\'ve accomplished here isn\'t just an incremental improvement," explained Dr. Michael Rodriguez, Lead Quantum Researcher. "We\'ve fundamentally changed how quantum systems maintain stability, opening doors to applications we previously thought were decades away."\n\nThe implications for cryptographic security are particularly profound. Current encryption methods that would take classical computers millions of years to break could potentially be solved in hours using quantum systems with our optimization techniques.\n\nHowever, RIMA Intelligence is equally committed to developing quantum-resistant encryption methods, ensuring that as quantum computing capabilities advance, data security evolves in parallel. Our research team is already working on next-generation cryptographic protocols designed to withstand quantum attacks.\n\nThis breakthrough positions RIMA Intelligence at the forefront of the quantum revolution, with potential applications spanning financial modeling, drug discovery, climate simulation, and artificial intelligence.',
      date: '2025-10-03',
      image: datacentre,
      featured: false,
      readTime: '6 min read',
      author: 'Dr. Michael Rodriguez, Lead Quantum Researcher'
    },
    {
      id: 3,
      category: 'csr',
      title: 'Digital Literacy Program Reaches 10,000 Students',
      excerpt: 'Our community outreach initiative successfully provides technology education to underserved communities across the region.',
      content: 'RIMA Intelligence celebrates a major milestone in our commitment to digital equity as our comprehensive Digital Literacy Program officially reaches 10,000 students across underserved communities in the region.\n\nLaunched two years ago, the program provides free computer training, coding workshops, and digital citizenship education to students who might otherwise lack access to quality technology education. The initiative operates in partnership with 45 schools and community centers across urban and rural areas.\n\n"Every child deserves the opportunity to develop digital skills that are essential in today\'s world," said Maria Santos, Director of Community Outreach. "This program isn\'t just about teaching technology – it\'s about opening doors to future opportunities and breaking down barriers to educational equity."\n\nThe curriculum covers fundamental computer skills, internet safety, basic programming concepts, and digital content creation. Advanced tracks include web development, mobile app creation, and introduction to artificial intelligence concepts.\n\nProgram participants have achieved remarkable outcomes, with 78% reporting increased confidence in using technology and 65% expressing interest in pursuing STEM careers. Several program graduates have gone on to win regional coding competitions and secure technology internships.\n\nLooking ahead, RIMA Intelligence plans to expand the program to reach 15,000 additional students over the next two years, with new focuses on cybersecurity awareness and emerging technologies like virtual reality and machine learning.',
      date: '2025-10-01',
      image: programmers,
      featured: false,
      readTime: '3 min read',
      author: 'Maria Santos, Director of Community Outreach'
    },
    {
      id: 4,
      category: 'product',
      title: 'Next-Generation Cloud Infrastructure Unveiled',
      excerpt: 'Introducing our sustainable, high-performance cloud solutions designed for enterprise-scale applications with zero downtime guarantee.',
      content: 'RIMA Intelligence unveils its next-generation cloud infrastructure platform, setting new industry standards for performance, sustainability, and reliability. This comprehensive solution offers enterprise-grade capabilities with an unprecedented zero-downtime guarantee.\n\nBuilt on a foundation of renewable energy and cutting-edge hardware optimization, our cloud infrastructure reduces energy consumption by 40% compared to traditional data centers while delivering superior performance metrics.\n\nThe platform features advanced auto-scaling capabilities, intelligent load balancing, and predictive maintenance systems that ensure optimal performance under any workload condition.',
      date: '2025-09-28',
      image: infrastructureServices,
      featured: false,
      readTime: '5 min read',
      author: 'James Wilson, Cloud Architecture Lead'
    },
    {
      id: 5,
      category: 'development',
      title: 'Strategic Partnership with Global Tech Leaders',
      excerpt: 'RIMA Intelligence forms strategic alliances with industry pioneers to accelerate innovation in artificial intelligence and machine learning.',
      content: 'RIMA Intelligence announces groundbreaking strategic partnerships with three leading global technology companies, creating a powerful ecosystem for accelerated innovation in artificial intelligence and machine learning.\n\nThese partnerships will enable collaborative research initiatives, shared technology development, and expanded market reach across multiple continents. The alliances represent a combined investment of over $50 million in joint research and development projects.\n\nKey focus areas include advancing natural language processing capabilities, developing more efficient neural network architectures, and creating industry-specific AI solutions.',
      date: '2025-09-25',
      image: softwareDevelopment,
      featured: false,
      readTime: '4 min read',
      author: 'Dr. Lisa Park, VP of Strategic Partnerships'
    },
    {
      id: 6,
      category: 'csr',
      title: 'Green Technology Initiative Reduces Carbon Footprint by 40%',
      excerpt: 'Our comprehensive sustainability program achieves remarkable environmental impact reduction through innovative green computing solutions.',
      content: 'RIMA Intelligence\'s comprehensive Green Technology Initiative has achieved a remarkable 40% reduction in our corporate carbon footprint, setting new benchmarks for environmental responsibility in the technology sector.\n\nThe initiative encompasses renewable energy adoption, server optimization, sustainable software development practices, and innovative cooling technologies that dramatically reduce energy consumption across all operations.\n\nThis achievement demonstrates that technological advancement and environmental stewardship can work hand in hand to create a more sustainable future.',
      date: '2025-09-22',
      image: aboutImage,
      featured: false,
      readTime: '7 min read',
      author: 'Elena Rodriguez, Sustainability Director'
    },
    {
      id: 7,
      category: 'product',
      title: 'Advanced Cybersecurity Suite Protects 500+ Enterprises',
      excerpt: 'Our cutting-edge security platform successfully safeguards critical business infrastructure against evolving cyber threats.',
      content: 'RIMA Intelligence\'s Advanced Cybersecurity Suite now protects over 500 enterprise clients worldwide, demonstrating exceptional effectiveness against sophisticated cyber threats and establishing new standards for digital security.\n\nThe platform utilizes AI-powered threat detection, behavioral analysis, and real-time response capabilities to identify and neutralize security risks before they can impact business operations.',
      date: '2025-09-20',
      image: programs1,
      featured: false,
      readTime: '5 min read',
      author: 'Robert Kim, Security Solutions Lead'
    },
    {
      id: 8,
      category: 'development',
      title: 'Innovation Lab Expands to Three New Locations',
      excerpt: 'RIMA Intelligence opens state-of-the-art research facilities to accelerate breakthrough technologies and foster collaboration.',
      content: 'RIMA Intelligence announces the expansion of our Innovation Lab network with three new state-of-the-art research facilities strategically located to foster collaboration and accelerate breakthrough technology development.\n\nThese facilities will focus on emerging technologies including quantum computing, advanced AI research, and sustainable technology solutions, bringing our total research capacity to over 200 scientists and engineers.',
      date: '2025-09-18',
      image: programs2,
      featured: false,
      readTime: '3 min read',
      author: 'Dr. Amanda Foster, Research Director'
    },
    {
      id: 9,
      category: 'csr',
      title: 'Community Technology Center Opens in Downtown',
      excerpt: 'New facility provides free computer access and training to bridge the digital divide in underserved neighborhoods.',
      content: 'RIMA Intelligence proudly opens a new Community Technology Center in the heart of downtown, providing free computer access, internet connectivity, and technology training to bridge the digital divide in underserved neighborhoods.',
      date: '2025-09-15',
      image: programs3,
      featured: false,
      readTime: '4 min read',
      author: 'Carlos Martinez, Community Programs Manager'
    },
    {
      id: 10,
      category: 'product',
      title: 'Machine Learning Platform Wins Industry Award',
      excerpt: 'RIMA Intelligence receives recognition for excellence in artificial intelligence innovation and practical business applications.',
      content: 'RIMA Intelligence\'s Machine Learning Platform receives the prestigious "Innovation Excellence Award" for outstanding achievements in artificial intelligence development and practical business applications.',
      date: '2025-09-12',
      image: programs4,
      featured: false,
      readTime: '3 min read',
      author: 'Jennifer Liu, Product Marketing Director'
    },
    {
      id: 11,
      category: 'development',
      title: 'New Research Partnership with Leading Universities',
      excerpt: 'Collaboration with top academic institutions accelerates breakthrough research in quantum computing and AI ethics.',
      content: 'RIMA Intelligence establishes groundbreaking research partnerships with five leading universities to accelerate breakthrough research in quantum computing applications and artificial intelligence ethics frameworks.',
      date: '2025-09-10',
      image: programs5,
      featured: false,
      readTime: '5 min read',
      author: 'Dr. Patricia Wong, Academic Relations Director'
    },
    {
      id: 12,
      category: 'csr',
      title: 'STEM Education Initiative Impacts 50+ Schools',
      excerpt: 'Our comprehensive educational program brings cutting-edge technology training directly to students and educators.',
      content: 'RIMA Intelligence\'s STEM Education Initiative successfully expands to impact over 50 schools, bringing cutting-edge technology training, coding bootcamps, and AI literacy programs directly to students and educators.',
      date: '2025-09-08',
      image: image06,
      featured: false,
      readTime: '6 min read',
      author: 'David Chen, Education Outreach Coordinator'
    },
    {
      id: 13,
      category: 'product',
      title: 'Cloud Security Platform Achieves SOC 2 Certification',
      excerpt: 'Industry-leading security standards validation ensures enterprise-grade protection for all client data and operations.',
      content: 'RIMA Intelligence\'s Cloud Security Platform achieves SOC 2 Type II certification, validating our commitment to industry-leading security standards and ensuring enterprise-grade protection for all client data and operations.',
      date: '2025-09-05',
      image: image08,
      featured: false,
      readTime: '4 min read',
      author: 'Michael Thompson, Compliance Director'
    },
    {
      id: 14,
      category: 'development',
      title: 'CEO Keynotes at Global Technology Summit',
      excerpt: 'RIMA Intelligence leadership shares vision for the future of artificial intelligence and sustainable technology solutions.',
      content: 'RIMA Intelligence CEO delivers keynote address at the Global Technology Summit, sharing our vision for the future of artificial intelligence, sustainable technology solutions, and the role of technology in addressing global challenges.',
      date: '2025-09-03',
      image: ceo,
      featured: false,
      readTime: '7 min read',
      author: 'Communications Team'
    },
    {
      id: 15,
      category: 'csr',
      title: 'Environmental Impact Report Shows 60% Efficiency Gain',
      excerpt: 'Annual sustainability report demonstrates significant progress in reducing environmental footprint through green technology.',
      content: 'RIMA Intelligence\'s annual Environmental Impact Report reveals a remarkable 60% efficiency gain in our operations, demonstrating significant progress in reducing our environmental footprint through innovative green technology solutions and sustainable business practices.',
      date: '2025-09-01',
      image: image10,
      featured: false,
      readTime: '5 min read',
      author: 'Sustainability Team'
    }
  ]

  const filterCategories = [
    { key: 'all', label: 'All News' },
    { key: 'product', label: 'Product Launches' },
    { key: 'development', label: 'Company Development' },
    { key: 'csr', label: 'CSR & Community' }
  ]

  const filteredNews = activeFilter === 'all' 
    ? newsData 
    : newsData.filter(item => item.category === activeFilter)

  const featuredNews = newsData.find(item => item.featured)
  const regularNews = filteredNews.filter(item => !item.featured)

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  const getCategoryColor = (category) => {
    const colors = {
      product: '#00d082',
      development: '#007acc',
      csr: '#ff6b6b'
    }
    return colors[category] || '#00d082'
  }

  // Newsletter functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleEmailChange = (e) => {
    setEmail(e.target.value)
    // Clear previous messages when user starts typing
    if (subscriptionMessage) {
      setSubscriptionMessage('')
      setSubscriptionStatus('')
    }
  }

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault()
    
    // Validate email
    if (!email.trim()) {
      setSubscriptionMessage('Please enter your email address')
      setSubscriptionStatus('error')
      return
    }

    if (!validateEmail(email)) {
      setSubscriptionMessage('Please enter a valid email address')
      setSubscriptionStatus('error')
      return
    }

    setIsSubscribing(true)
    setSubscriptionMessage('')

    try {
      // Create FormData for Web3Forms API
      const formData = new FormData()
      formData.append("access_key", "8f3bd8f4-57a3-4a6c-9bfc-ee63ba778c52")
      formData.append("email", email)
      formData.append("subject", "Newsletter Subscription")
      formData.append("message", `Newsletter subscription request from: ${email}`)
      formData.append("from_name", "RIMA Intelligence Newsletter")

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      })

      const data = await response.json()

      if (data.success) {
        setSubscriptionMessage('Thank you! You\'ve been successfully subscribed to our newsletter.')
        setSubscriptionStatus('success')
        setEmail('') // Clear the form
        
        // Clear success message after 5 seconds
        setTimeout(() => {
          setSubscriptionMessage('')
          setSubscriptionStatus('')
        }, 5000)
      } else {
        console.log("Newsletter subscription error", data)
        setSubscriptionMessage('Something went wrong. Please try again later.')
        setSubscriptionStatus('error')
      }
      
    } catch (error) {
      console.log("Newsletter subscription error", error)
      setSubscriptionMessage('Something went wrong. Please try again later.')
      setSubscriptionStatus('error')
    } finally {
      setIsSubscribing(false)
    }
  }

  return (
    <div className="news-page">
      {/* Hero Section */}
      <div className="news-hero">
        <div className="news-hero-content">
          <h1>News & Press</h1>
          <p>Stay updated with the latest developments, innovations, and stories from RIMA Intelligence</p>
        </div>
      </div>

      {/* Filter Section */}
      <div className="news-filters">
        <div className="container">
          <div className="filter-buttons">
            {filterCategories.map(category => (
              <button
                key={category.key}
                className={`filter-btn ${activeFilter === category.key ? 'active' : ''}`}
                onClick={() => setActiveFilter(category.key)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Article */}
      {activeFilter === 'all' && featuredNews && (
        <div className="featured-section">
          <div className="container">
            <div className="featured-article">
              <div className="featured-image">
                <img src={featuredNews.image} alt={featuredNews.title} />
                <div className="featured-overlay">
                  <span className="featured-badge">Featured</span>
                  <span 
                    className="category-tag"
                    style={{ backgroundColor: getCategoryColor(featuredNews.category) }}
                  >
                    {featuredNews.category.toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="featured-content">
                <div className="featured-meta">
                  <span className="date">{formatDate(featuredNews.date)}</span>
                  <span className="read-time">{featuredNews.readTime}</span>
                </div>
                <h2>{featuredNews.title}</h2>
                <p>{featuredNews.excerpt}</p>
                <button className="read-more-btn" onClick={() => openModal(featuredNews)}>Read Full Article</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* News Grid */}
      <div className="news-grid-section">
        <div className="container">
          <div className="news-grid">
            {regularNews.map(article => (
              <div 
                key={article.id}
                className={`news-card ${animatedCards.includes(article.id.toString()) ? 'animate' : ''}`}
                data-card-id={article.id}
              >
                <div className="card-image">
                  <img src={article.image} alt={article.title} />
                  <div className="card-overlay">
                    <span 
                      className="category-tag"
                      style={{ backgroundColor: getCategoryColor(article.category) }}
                    >
                      {article.category.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="card-content">
                  <div className="card-meta">
                    <span className="date">{formatDate(article.date)}</span>
                    <span className="read-time">{article.readTime}</span>
                  </div>
                  <h3>{article.title}</h3>
                  <p>{article.excerpt}</p>
                  <a href="#" className="read-more-link" onClick={(e) => { e.preventDefault(); openModal(article); }}>Read More →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Subscription */}
      <div className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h3>Stay Informed</h3>
              <p>Subscribe to our newsletter and never miss important updates about our latest innovations and developments.</p>
            </div>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <div className="form-group">
                <input 
                  type="email" 
                  value={email}
                  onChange={handleEmailChange}
                  placeholder="Enter your email address"
                  disabled={isSubscribing}
                  className={subscriptionStatus === 'error' ? 'error' : ''}
                />
                <button 
                  type="submit" 
                  disabled={isSubscribing}
                  className={`subscribe-btn ${isSubscribing ? 'loading' : ''}`}
                >
                  {isSubscribing ? 'Subscribing...' : 'Subscribe'}
                </button>
              </div>
              {subscriptionMessage && (
                <div className={`subscription-message ${subscriptionStatus}`}>
                  {subscriptionMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Article Modal */}
      {isModalOpen && selectedArticle && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-meta">
                <span 
                  className="category-tag"
                  style={{ backgroundColor: getCategoryColor(selectedArticle.category) }}
                >
                  {selectedArticle.category.toUpperCase()}
                </span>
                <span className="modal-date">{formatDate(selectedArticle.date)}</span>
                <span className="modal-read-time">{selectedArticle.readTime}</span>
              </div>
              <button className="modal-close" onClick={closeModal}>×</button>
            </div>
            
            <div className="modal-image">
              <img src={selectedArticle.image} alt={selectedArticle.title} />
            </div>
            
            <div className="modal-body">
              <h1>{selectedArticle.title}</h1>
              {selectedArticle.author && (
                <p className="modal-author">By {selectedArticle.author}</p>
              )}
              <div className="modal-content-text">
                {selectedArticle.content.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

>>>>>>> 19a0cc8a0e1e05d5cacd38408e7a96772c676422
export default NewsPage