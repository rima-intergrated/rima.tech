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

  // Close mobile menu when clicking outside
  useEffect(() => {
    if (!mobileMenu) return;
    const handleClick = (e) => {
      // Only close if click is NOT inside nav or menu icon
      const nav = document.querySelector('nav');
      const menuIcon = document.querySelector('.menu-icon');
      if (nav && !nav.contains(e.target) && menuIcon && !menuIcon.contains(e.target)) {
        setMobileMenu(false);
      }
      // If overlay is clicked, close
      if (e.target.classList.contains('mobile-menu-overlay')) {
        setMobileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [mobileMenu]);

  return (
    <>
      {mobileMenu && <div className="mobile-menu-overlay" style={{position:'fixed',top:0,left:0,right:0,bottom:0,background:'rgba(0,0,0,0.3)',zIndex:9}}></div>}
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

          <li>
            <RouterLink to='/about' className={location.pathname === '/about' ? 'active' : ''}>Corporate Overview</RouterLink>
          </li>
          <li>
            <RouterLink to='/team' className={location.pathname === '/team' ? 'active' : ''}>Our Team</RouterLink>
          </li>

          <li><RouterLink to="/business" className={location.pathname === '/business' ? 'active' : ''}>Our Business</RouterLink>          
          </li>

          <li><RouterLink to="/news" className={location.pathname === '/news' ? 'active' : ''}>News and Press</RouterLink>          
          </li>

          {/* Meet Our Team now under Our Team dropdown */}
          <li>
            <RouterLink to="/contact" className={`btn ${location.pathname === '/contact' ? 'active' : ''}`}>Contact</RouterLink>
          </li>
        </ul>
        <img src={menu_icon} className='menu-icon' onClick={toggleMenu}/>
      </nav>
    </>
  )
}
export default Navbar