import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import { Menu, X, User, MapPin, Clock, Phone, Mail } from 'lucide-react';
import aureaLogo from '../assets/AUREA.logo-removebg-preview-crop.png';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About Us', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header style={{ width: '100%', zIndex: 100, position: 'absolute', top: 0, left: 0, right: 0, background: 'transparent' }}>
      <div className="contact-info-bar" style={{ background: 'transparent', color: 'white', padding: '8px 0', fontSize: '13px', borderBottom: '1px solid rgba(255, 255, 255, 0.23)' }}>
        <div className="contact-info-inner" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', padding: '8px 40px', width: '100%', gap: '20px' }}>
          <div className="contact-info-group" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={14} />
              <span>123 Cafe Street, Coffeeville</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={14} />
              <span>Mon-Sun: 8:00 AM - 10:00 PM</span>
            </div>
          </div>
          <div className="contact-info-group" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Phone size={14} />
              <span>+1 (555) 123-4567</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Mail size={14} />
              <span>hello@aureacafe.com</span>
            </div>
          </div>
        </div>
      </div>
      
      <nav>
        <div className="nav-container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', padding: '0 40px' }}>
        
        <Link to="/" className="nav-mark" style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{
            height: '50px',
            width: '85px',
            backgroundColor: 'var(--travertine)',
            WebkitMaskImage: `url(${aureaLogo})`,
            WebkitMaskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            WebkitMaskPosition: 'left center',
            maskImage: `url(${aureaLogo})`,
            maskSize: 'contain',
            maskRepeat: 'no-repeat',
            maskPosition: 'left center'
          }} title="Aurea Cafe" />
        </Link>

        {/* Desktop Nav */}
        <ul className="nav-links desktop-only">
          {navLinks.map(link => (
            <li key={link.name}>
              <Link to={link.path} className={isActive(link.path)}>{link.name}</Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4 desktop-only">
              <Link to="/dashboard" className="text-travertine-dim flex items-center gap-2">
                {user.avatar ? (
                  <img 
                    src={user.avatar} 
                    alt={user.name}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid var(--travertine-dim)'
                    }}
                  />
                ) : (
                  <User size={18} />
                )}
              </Link>
              <button onClick={logout} className="btn btn-secondary" style={{ padding: '8px 16px'}}>
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4 desktop-only">
              <Link to="/login" className="text-travertine-dim">Login</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>
                Sign Up
              </Link>
            </div>
          )}

          {/* Mobile User Account Button - Left of Menu Icon */}
          {user && (
            <Link 
              to="/dashboard" 
              className="mobile-only mobile-user-btn"
              style={{ 
                background: 'none', 
                border: 'none', 
                color: 'var(--travertine)', 
                cursor: 'pointer', 
                display: 'none',
                padding: '8px'
              }}
            >
              {user.avatar ? (
                <img 
                  src={user.avatar} 
                  alt={user.name}
                  style={{
                    width: '35px',
                    height: '35px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid var(--travertine)'
                  }}
                />
              ) : (
                <User size={24} />
              )}
            </Link>
          )}

          {/* Mobile Menu Icon - Right Side */}
          <button
            className="mobile-menu-icon"
            style={{ background: 'none', border: 'none', color: 'var(--travertine)', cursor: 'pointer', display: 'none' }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu size={28} />
          </button>
        </div>
        </div>

      {/* Mobile Sidebar - Slides from Left */}
      {isMobileMenuOpen && (
        <>
          {/* Overlay */}
          <div 
            className="mobile-sidebar-overlay"
            style={{ 
              position: 'fixed', 
              top: 0, 
              left: 0, 
              right: 0, 
              bottom: 0, 
              background: 'rgba(0, 0, 0, 0.7)', 
              zIndex: 999,
              animation: 'fadeIn 0.3s ease-out'
            }}
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          {/* Sidebar */}
          <div 
            className="mobile-sidebar"
            style={{ 
              position: 'fixed', 
              top: 0, 
              left: 0, 
              width: '280px',
              height: '100vh',
              background: 'linear-gradient(180deg, #17110C 0%, #0d0d0d 100%)',
              padding: '24px',
              borderRight: '1px solid rgba(231,220,199,0.2)',
              zIndex: 1000,
              overflowY: 'auto',
              animation: 'slideInLeft 0.3s ease-out',
              boxShadow: '4px 0 24px rgba(0, 0, 0, 0.5)',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'none',
                border: 'none',
                color: 'var(--travertine)',
                cursor: 'pointer',
                padding: '8px',
                zIndex: 10
              }}
            >
              <X size={24} />
            </button>

            {/* TOP SECTION - Aurea Logo */}
            <div style={{ textAlign: 'center', marginBottom: '16px' }}>
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
                <div style={{
                  height: '50px',
                  width: '120px',
                  margin: '0 auto',
                  backgroundColor: 'var(--travertine)',
                  WebkitMaskImage: `url(${aureaLogo})`,
                  WebkitMaskSize: 'contain',
                  WebkitMaskRepeat: 'no-repeat',
                  WebkitMaskPosition: 'center',
                  maskImage: `url(${aureaLogo})`,
                  maskSize: 'contain',
                  maskRepeat: 'no-repeat',
                  maskPosition: 'center'
                }} />
              </Link>
            </div>

            {/* SECOND SECTION - Navigation Links */}
            <div>
              <ul style={{ 
                listStyle: 'none', 
                padding: 0, 
                margin: '0', 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '0' 
              }}>
                {navLinks.map(link => (
                  <li key={link.name}>
                    <Link 
                      to={link.path} 
                      onClick={() => setIsMobileMenuOpen(false)} 
                      className={isActive(link.path)}
                      style={{ 
                        color: 'var(--travertine)', 
                        textDecoration: 'none',
                        display: 'block',
                        padding: '10px 16px',
                        transition: 'color 0.2s ease',
                        background: 'transparent',
                        fontSize: '15px',
                        fontWeight: '500',
                        borderBottom: '1px solid rgba(231,220,199,0.05)'
                      }}
                      onMouseEnter={(e) => e.target.style.color = 'var(--travertine-dim)'}
                      onMouseLeave={(e) => e.target.style.color = 'var(--travertine)'}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
                
                {/* User Links */}
                {user ? (
                  <li>
                    <button 
                      onClick={() => { logout(); setIsMobileMenuOpen(false); }} 
                      className="btn btn-secondary"
                      style={{ width: '100%', padding: '10px 16px', borderRadius: '0' }}
                    >
                      Logout
                    </button>
                  </li>
                ) : (
                  <>
                    <li>
                      <Link 
                        to="/login" 
                        onClick={() => setIsMobileMenuOpen(false)}
                        style={{ 
                          color: 'var(--travertine)',
                          textDecoration: 'none',
                          display: 'block',
                          padding: '10px 16px',
                          fontSize: '15px',
                          fontWeight: '500',
                          borderBottom: '1px solid rgba(231,220,199,0.05)',
                          transition: 'color 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--travertine-dim)'}
                        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--travertine)'}
                      >
                        Login
                      </Link>
                    </li>
                    <li>
                      <Link 
                        to="/register" 
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="btn btn-primary"
                        style={{ width: '100%', display: 'block', textAlign: 'center', padding: '10px 16px', borderRadius: '0' }}
                      >
                        Sign Up
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>

            {/* THIRD SECTION - Visit Us Details */}
            <div style={{ 
              textAlign: 'center',
              padding: '16px 0',
              borderTop: '1px solid rgba(231,220,199,0.1)',
              borderBottom: '1px solid rgba(231,220,199,0.1)',
              margin: '26px',
              marginTop:'50px'
            }}>
              <h3 style={{
                fontSize: '18px',
                fontWeight: 'bold',
                color: 'var(--travertine)',
                marginBottom: '12px',
                letterSpacing: '0.5px'
              }}>
                VISIT US
              </h3>

              {/* Contact Info */}
              <div style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '4px',
                fontSize: '11px',
                color: 'rgba(231, 220, 199, 0.8)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                  <MapPin size={11} />
                  <span>123 Coffee Lane, Brew City</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                  <Mail size={11} />
                  <span>hello@aurea.cafe</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                  <Phone size={11} />
                  <span>Booking: (555) 123-4567</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                  <Clock size={11} />
                  <span>Open: Mon-Sun 8:00 AM - 10:00 PM</span>
                </div>
              </div>
            </div>

            {/* BOTTOM SECTION - Book Through Call */}
            <div style={{
              textAlign: 'center',
              padding: '14px',
              marginBottom:'100px',
              background: 'rgba(201, 187, 160, 0.08)',
              borderRadius: '8px',
              border: '1px solid rgba(201, 187, 160, 0.2)',
              // marginTop: '12px'
            }}>
              <div style={{
                fontSize: '10px',
                fontWeight: 'bold',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: 'white',
                marginBottom: '4px'
              }}>
                Book Through Call
              </div>
              <a
                href="tel:+8685234664"
                style={{
                  fontSize: '16px',
                  fontWeight: 'bold',
                  color: 'var(--travertine-dim)',
                  textDecoration: 'none',
                  letterSpacing: '0.5px'
                }}
              >
                +86 852 346 64
              </a>
            </div>
          </div>
        </>
      )}
      </nav>
    </header>
  );
};

export default Navbar;
