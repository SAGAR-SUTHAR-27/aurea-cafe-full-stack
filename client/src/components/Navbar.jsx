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
                <User size={18} />
                <span>{user.name}</span>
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

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-only"
            style={{ background: 'none', border: 'none', color: 'var(--travertine)', cursor: 'pointer', display: 'none' }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div style={{ position: 'absolute', top: '100%', left: 0, width: '100%', background: 'var(--walnut-deep)', padding: '20px', borderBottom: '1px solid rgba(231,220,199,0.1)' }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {navLinks.map(link => (
              <li key={link.name}>
                <Link to={link.path} onClick={() => setIsMobileMenuOpen(false)} style={{ color: 'var(--travertine)', textDecoration: 'none' }}>{link.name}</Link>
              </li>
            ))}
            {user ? (
              <>
                <li><Link to="/dashboard" style={{ color: 'var(--clay)' }}>Dashboard</Link></li>
                <li><button onClick={logout} className="btn btn-secondary">Logout</button></li>
              </>
            ) : (
              <>
                <li><Link to="/login" style={{ color: 'var(--travertine)' }}>Login</Link></li>
                <li><Link to="/register" className="btn btn-primary">Sign Up</Link></li>
              </>
            )}
          </ul>
        </div>
      )}
    </nav>
    </header>
  );
};

export default Navbar;
