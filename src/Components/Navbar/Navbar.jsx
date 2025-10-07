<<<<<<< HEAD
import { useEffect ,useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import { Link } from 'react-scroll';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import menu_icon from '../../assets/menu_icon.png'
import rima_intelligence from '../../assets/rima_intelligence.png'

function Navbar() {
  const [sticky, setSticky] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  
  useEffect(()=> {
    window.addEventListener('scroll', ()=>{
      window.scrollY > 50 ? setSticky(true) : setSticky(false);
    })
  },[])

  const [mobileMenu, setMobileMenu] = useState(false)
  const toggleMenu = () => {
    mobileMenu ? setMobileMenu(false) : setMobileMenu(true)
  }

  return (
    <nav className={`container ${sticky ? 'dark-nav' : ''}`}>
      <RouterLink to="/">
        <img src={rima_intelligence} alt='' className='logo'/>
      </RouterLink>
      <ul className={mobileMenu ? '' : 'hide-mobile-menu'}>
        <li>
          {isHomePage ? (
            <Link to='hero' smooth={true} offset={0} duration={500} className={isHomePage ? 'active' : ''}>Home</Link>
          ) : (
            <RouterLink to="/" className={isHomePage ? 'active' : ''}>Home</RouterLink>
          )}
        </li>

        <li><RouterLink to='/about' className={location.pathname === '/about' ? 'active' : ''}>About Us</RouterLink>
        </li>

        <li><RouterLink to="/business" className={location.pathname === '/business' ? 'active' : ''}>Our Business</RouterLink>          
        </li>

        <li><RouterLink to="/news" className={location.pathname === '/news' ? 'active' : ''}>News and Press</RouterLink>          
        </li>

        <li>
          <RouterLink to="/contact" className={`btn ${location.pathname === '/contact' ? 'active' : ''}`}>Contact</RouterLink>
        </li>
      </ul>
      <img src={menu_icon} className='menu-icon' onClick={toggleMenu}/>
    </nav>
  )
}

=======
import { useEffect ,useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import { Link } from 'react-scroll';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import menu_icon from '../../assets/menu_icon.png'
import rima_intelligence from '../../assets/rima_intelligence.png'

function Navbar() {
  const [sticky, setSticky] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  
  useEffect(()=> {
    window.addEventListener('scroll', ()=>{
      window.scrollY > 50 ? setSticky(true) : setSticky(false);
    })
  },[])

  const [mobileMenu, setMobileMenu] = useState(false)
  const toggleMenu = () => {
    mobileMenu ? setMobileMenu(false) : setMobileMenu(true)
  }

  return (
    <nav className={`container ${sticky ? 'dark-nav' : ''}`}>
      <RouterLink to="/">
        <img src={rima_intelligence} alt='' className='logo'/>
      </RouterLink>
      <ul className={mobileMenu ? '' : 'hide-mobile-menu'}>
        <li>
          {isHomePage ? (
            <Link to='hero' smooth={true} offset={0} duration={500} className={isHomePage ? 'active' : ''}>Home</Link>
          ) : (
            <RouterLink to="/" className={isHomePage ? 'active' : ''}>Home</RouterLink>
          )}
        </li>

        <li><RouterLink to='/about' className={location.pathname === '/about' ? 'active' : ''}>About Us</RouterLink>
        </li>

        <li><RouterLink to="/business" className={location.pathname === '/business' ? 'active' : ''}>Our Business</RouterLink>          
        </li>

        <li><RouterLink to="/news" className={location.pathname === '/news' ? 'active' : ''}>News and Press</RouterLink>          
        </li>

        <li>
          <RouterLink to="/contact" className={`btn ${location.pathname === '/contact' ? 'active' : ''}`}>Contact</RouterLink>
        </li>
      </ul>
      <img src={menu_icon} className='menu-icon' onClick={toggleMenu}/>
    </nav>
  )
}

>>>>>>> 19a0cc8a0e1e05d5cacd38408e7a96772c676422
export default Navbar