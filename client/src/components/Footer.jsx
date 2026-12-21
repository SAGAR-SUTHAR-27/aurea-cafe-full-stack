import { Link } from 'react-router-dom';
import aureaLogo from '../assets/AUREA.logo-removebg-preview-crop.png';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          
          {/* Column 1: Links (vertical) - Desktop only */}
          <div className="footer-col footer-nav-links footer-desktop-nav">
         
            <ul className='ulll' style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Column 2: Logo, Address, Subscribe */}
          <div className="footer-col footer-center" style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            // background:'black',
            backdropFilter:"blur(10px)",
            alignItems: 'center', 
            textAlign: 'center',
            position: 'relative',
            border: '3px solid rgba(231, 220, 199, 0.2)',
            padding: '60px 20px',
            borderRadius: '12px'
          }}>
            {/* Retro Swirl Floral Corner — Top Left */}
            <img src="/images/retro-corner.png" alt="" style={{ position: 'absolute', top: '0', left: '0', width: '70px', height: '70px', borderRadius:'12px' , objectFit: 'contain', pointerEvents: 'none', zIndex: 2 }} />
            {/* Retro Swirl Floral Corner — Top Right */}
            <img src="/images/retro-corner.png" alt="" style={{ position: 'absolute', top: '0', right: '0', width: '70px', height: '70px', borderRadius:'12px' , objectFit: 'contain', transform: 'scaleX(-1)', pointerEvents: 'none', zIndex: 2 }} />
            {/* Retro Swirl Floral Corner — Bottom Right */}
            <img src="/images/retro-corner.png" alt="" style={{ position: 'absolute', bottom: '0', right: '0', width: '70px', height: '70px', borderRadius:'12px' , objectFit: 'contain', transform: 'scale(-1, -1)', pointerEvents: 'none', zIndex: 2 }} />
            {/* Retro Swirl Floral Corner — Bottom Left */}
            <img src="/images/retro-corner.png" alt="" style={{ position: 'absolute', bottom: '0', left: '0', width: '70px', height: '70px', borderRadius:'12px' , objectFit: 'contain', transform: 'scaleY(-1)', pointerEvents: 'none', zIndex: 2 }} />
            
            {/* 1. Main Logo */}
            <Link to="/" className="footer-logo" style={{ marginBottom: '24px', display: 'flex', justifyContent: 'center' }}>
              <div style={{
                height: '70px',
                width: '280px',
                backgroundColor: 'var(--travertine)',
                WebkitMaskImage: `url(${aureaLogo})`,
                WebkitMaskSize: 'contain',
                WebkitMaskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskImage: `url(${aureaLogo})`,
                maskSize: 'contain',
                maskRepeat: 'no-repeat',
                maskPosition: 'center'
              }} title="Aurea Cafe" />
            </Link>
            
            {/* 2. Address */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', marginBottom: '24px' }}>
              <div className="flex gap-2 justify-center items-center" style={{ fontSize: '14px', color:'gray',fontWeight:'bold', fontFamily:'sans-serif'}}>
                {/* <MapPin size={14} className="text-clay" />  */}
                <span>123 Coffee Lane, Brew City</span>
              </div>
              
              {/* 3. Email */}
              <div className="flex gap-2 justify-center items-center text-travertine-dim" style={{ fontSize: '14px', color:'gray',fontWeight:'bold', fontFamily:'sans-serif' }}>
                {/* <Mail size={14} className="text-clay" />  */}
                <span>hello@aurea.cafe</span>
              </div>
              
              {/* 4. Booking Contact */}
              <div className="flex gap-2 justify-center items-center text-travertine-dim" style={{  fontSize: '14px', color:'gray',fontWeight:'bold', fontFamily:'sans-serif' }}>
                {/* <Phone size={14} className="text-clay" />  */}
                <span>Booking: (555) 123-4567</span>
              </div>
              
              {/* 5. Open Time */}
              <div className="flex gap-2 justify-center items-center text-travertine-dim" style={{  fontSize: '14px', color:'gray',fontWeight:'bold', fontFamily:'sans-serif' }}>
                {/* <Clock size={14} className="text-clay" />  */}
                <span>Open: Mon-Sun 8:00 AM - 10:00 PM</span>
              </div>
            </div>

            {/* 6. Get News & Offer */}
            <p style={{ color: 'white', margin: '0 0 0px 0', fontSize: '22px', letterSpacing: '0.05em', fontFamily:' var(--font-primary)' }}>Get News & Offers</p>
            
            {/* 7. Subscribe us & get 25% off */}
            <p className="text-travertine-dim" style={{ margin: '0 0 16px 0', fontSize: '11px', fontWeight:'bold' , color:'gray'}}>
              Subscribe to us & get <span style={{ color: 'white' }}> 25% off</span>.
            </p>
            
            {/* 8. Email Subscribe */}
            <div style={{ display: 'flex', width: '100%', maxWidth: '320px' }}>
              <input 
                type="email" 
                placeholder="Your email address" 
                style={{ 
                  padding: '12px 16px', 
                  background: 'rgba(10, 10, 10, 0.32)', 
                  border: '1px solid rgba(231, 220, 199, 0.2)', 
                  color: 'var(--travertine)',
                  borderRadius: '4px 0 0 4px',
                  outline: 'none',
                  width: '100%',
                  fontFamily:'sans-serif',
                  fontSize: '11px'
                }} 
              />
              <button 
                style={{
                  background: 'var(--travertine-dim)',
                  color:'black',
                  border: 'none',
                  padding: '12px 20px',
                  borderRadius: '0 4px 4px 0',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontFamily:'sans-serif',
                  fontSize: '10px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.2em'
                }}
              >
                Subscribe
              </button>
            </div>
          </div>

          {/* Column 3: Social Media (text only) - Desktop only */}
          <div className="footer-col footer-social-links footer-desktop-social" style={{ textAlign: 'center' }}>
         
            <ul style={{ textAlign:'center' }}>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Twitter</a></li>
              <li><a href="#">LinkedIn</a></li>
            </ul>
          </div>

        </div>

        {/* Mobile Links Container - Shows only on mobile below center column */}
        <div className="footer-mobile-links">
          <div className="footer-mobile-nav">
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-mobile-social">
            <ul>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Twitter</a></li>
              <li><a href="#">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom" style={{ justifyContent: 'center' }}>
          <p>&copy; {new Date().getFullYear()} Aurea Cafe. All Rights Reserved | Created By <span style={{color:'var(--travertine-dim)',textDecoration:'underline',fontWeight:'bold'}}  >Sagar Suthar</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
