import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom'
import WidgetsIcon from '@mui/icons-material/Widgets';
import CloseIcon from '@mui/icons-material/Close';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import '../Style/Navbar.css';

function NavLink({ path, linkname }) {
  const currentPath = useLocation().pathname;
  const mystyle = { color: "orangered" }

  return (
    <li><Link to={path} style={currentPath.includes(linkname) ? mystyle : {}}>{linkname}</Link></li>
  )
}

function Navbar() {
  const [isActive, setIsActive] = useState(false);

  const toggleMenu = () => {
    setIsActive(!isActive);
  };

  return (
    <nav className="navbar position-relative">
      <div className="navbar-logo">
        <a href="/">ZUDIO</a>
      </div>
      <ul className={`navbar-links ${isActive ? 'active' : ''}`}>
        <NavLink path="/" linkname="Home" />
        <NavLink path="/Mens" linkname="Mens" />
        <NavLink path="/Womens" linkname="Womens" />
        <NavLink path="/Contact" linkname="Contact" />
        <Link to="/cart">
          <ShoppingCartIcon className='icons' />
        </Link>
      </ul>

      <div className="hamburger" onClick={toggleMenu}>
        {isActive ? <CloseIcon className="icon" /> : <WidgetsIcon className="icon" />}
      </div>
    </nav>
  );
}

export default Navbar;
