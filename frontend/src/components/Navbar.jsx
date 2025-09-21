import React, { useState } from 'react';
import { Menu, X, ChevronDown, ShoppingBag, User, Heart, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css'

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  function userLogin(){
    navigate("/login"); 
  }
  const navItems = [
    {
      title: 'Women',
      items: [
        { name: 'Ready to Wear', href: '/category/women/Ready-to-Wear' },
        { name: 'Unstitched', href: '/category/women/unstitched' },
        { name: 'West', href: '/category/women/Western' },
        { name: 'Sleep Wear', href: '/category/women/Sleepwear' }
      ]
    },
    {
      title: 'Men',
      items: [
        { name: 'Stitched', href: '/category/men/stitched' },
        { name: 'Unstitched', href: '/category/men/unstitched' },
        { name: 'Western', href: '/category/men/Western' },
        { name: 'Sleep Wear', href: '/category/men/Sleepwear' }
      ]
    },
    {
      title: 'Fragrances',
      items: [
        { name: 'For Him', href: '/fragrances/for-him' },
        { name: 'For Her', href: '/fragrances/for-her' },
      ]
    },
    {
      title: 'Sale',
      items: [
        { name: 'Help Center', href: '/help' },
        { name: 'Contact Us', href: '/contact' },
        { name: 'Shipping Info', href: '/shipping' },
        { name: 'Returns', href: '/returns' }
      ]
    }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      

      <nav className="navbar">
        <div className="navbar-container">
          <a href="/" className="navbar-logo">
            UrbanStitch
          </a>

          {/* Desktop Navigation */}
          <ul className="nav-menu">
            {navItems.map((item, index) => (
              <li key={index} className="nav-item">
                <a href="#" className="nav-link">
                  {item.title}
                  <ChevronDown className="chevron-icon" />
                </a>
                <div className="dropdown">
                  {item.items.map((subItem, subIndex) => (
                    <a
                      key={subIndex}
                      href={subItem.href}
                      className="dropdown-item"
                    >
                      {subItem.name}
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ul>

          {/* Right side icons */}
          <div className="nav-icons">
            <button className="icon-btn">
              <Search className="icon" />
            </button>
            <button className="icon-btn">
              <Heart className="icon" />
            </button>
            <button className="icon-btn">
              <ShoppingBag className="icon" />
            </button>
            <button className="icon-btn" onClick={userLogin}>
              <User className="icon" />
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button className="mobile-toggle" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <X className="icon" /> : <Menu className="icon" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
          {navItems.map((item, index) => (
            <div key={index} className="mobile-nav-item">
              <a href="#" className="mobile-nav-link">
                {item.title}
              </a>
              <div className="mobile-dropdown">
                {item.items.map((subItem, subIndex) => (
                  <a
                    key={subIndex}
                    href={subItem.href}
                    className="mobile-dropdown-item"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {subItem.name}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Navbar;