import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Footer from './Components/Footer/Footer'
import Home from './Pages/Home/Home'
import AboutPage from './Pages/About page/AboutPage'
import ContactPage from './Pages/ContactPage/ContactPage'
import OurBusinessPage from './Pages/OurBusinessPage/OurBusinessPage'
import NewsPage from './Pages/News page/NewsPage'
import TeamPage from './Pages/TeamPage/TeamPage'

const App = () => {
  return (
    <Router>
      <div>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/business" element={<OurBusinessPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/team" element={<TeamPage />} />
        </Routes>
        <Footer/>
      </div>
    </Router>
  )
}

export default App