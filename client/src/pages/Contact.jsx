import { useState, useEffect } from 'react';
import { apiUrl } from '../utils/api';
import { MapPin, Phone, Mail, Send, Clock, MessageCircle } from 'lucide-react';
import decorationImg from '../assets/decoration-cropped.png';
import latteImg from '../assets/aurea-bg-latte.png';
import bobaIcon from '../assets/food-icon/boba.png';
import burgerIcon from '../assets/food-icon/burger.png';
import cakeIcon from '../assets/food-icon/cake.png';
import croissantIcon from '../assets/food-icon/croissant.png';
import pizzaIcon from '../assets/food-icon/pizza.png';
import icecream from '../assets/food-icon/icecream.png';


const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ loading: false, success: false, error: '' });

  // Preload Google Maps
  useEffect(() => {
    // Add preconnect for Google Maps
    const preconnect1 = document.createElement('link');
    preconnect1.rel = 'preconnect';
    preconnect1.href = 'https://www.google.com';
    document.head.appendChild(preconnect1);

    const preconnect2 = document.createElement('link');
    preconnect2.rel = 'preconnect';
    preconnect2.href = 'https://maps.googleapis.com';
    document.head.appendChild(preconnect2);

    const preconnect3 = document.createElement('link');
    preconnect3.rel = 'preconnect';
    preconnect3.href = 'https://maps.gstatic.com';
    document.head.appendChild(preconnect3);

    // Cleanup
    return () => {
      document.head.removeChild(preconnect1);
      document.head.removeChild(preconnect2);
      document.head.removeChild(preconnect3);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: '' });

    try {
      const res = await fetch(apiUrl('/api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setStatus({ loading: false, success: true, error: '' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        const data = await res.json();
        throw new Error(data.error || 'Failed to send message');
      }
    } catch (error) {
      setStatus({ loading: false, success: false, error: error.message });
    }
  };

  return (
    <>
      <div className="animate-fade-in page-content">
        <style>{`
        .contact-info-card {
          transition: all 0.3s ease;
        }
        .contact-info-card:hover {
          transform: translateY(-4px);
          border-color: rgba(201, 187, 160, 0.3) !important;
          background: rgba(201, 187, 160, 0.06) !important;
        }
        .hours-row {
          transition: all 0.2s ease;
        }
        .hours-row:hover {
          background: rgba(201, 187, 160, 0.05);
          padding-left: 8px;
        }
        .decorative-line {
          width: 60px;
          height: 2px;
          background: linear-gradient(90deg, transparent, #c9bba0, transparent);
          margin: 0 auto;
        }
        .floating-element {
          animation: float 6s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .contact-pattern {
          position: absolute;
          width: 200px;
          height: 200px;
          border: 1px solid rgba(201, 187, 160, 0.1);
          border-radius: 50%;
          pointer-events: none;
        }
        .contact-pattern-1 {
          top: 10%;
          left: 5%;
          animation: pulse 8s ease-in-out infinite;
        }
        .contact-pattern-2 {
          bottom: 15%;
          right: 8%;
          animation: pulse 10s ease-in-out infinite 2s;
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(1.1); opacity: 0.5; }
        }
        @keyframes bokehFloat1 {
          0%, 100% { 
            transform: translate(0, 0) scale(1) rotate(0deg); 
            opacity: 0.6;
          }
          25% { 
            transform: translate(15px, -20px) scale(1.15) rotate(90deg); 
            opacity: 0.8;
          }
          50% { 
            transform: translate(25px, -10px) scale(0.85) rotate(180deg); 
            opacity: 0.5;
          }
          75% { 
            transform: translate(10px, 10px) scale(1.1) rotate(270deg); 
            opacity: 0.7;
          }
        }
        @keyframes bokehFloat2 {
          0%, 100% { 
            transform: translate(0, 0) scale(1); 
            opacity: 0.5;
            filter: blur(20px) hue-rotate(0deg);
          }
          33% { 
            transform: translate(-20px, 15px) scale(1.2); 
            opacity: 0.8;
            filter: blur(25px) hue-rotate(30deg);
          }
          66% { 
            transform: translate(-10px, -15px) scale(0.9); 
            opacity: 0.6;
            filter: blur(18px) hue-rotate(-30deg);
          }
        }
        @keyframes bokehFloat3 {
          0%, 100% { 
            transform: translate(0, 0) scale(1); 
            opacity: 0.6;
            filter: blur(18px);
          }
          20% { 
            transform: translate(18px, 20px) scale(1.12); 
            opacity: 0.8;
            filter: blur(22px);
          }
          40% { 
            transform: translate(-8px, 12px) scale(0.88); 
            opacity: 0.5;
            filter: blur(15px);
          }
          60% { 
            transform: translate(12px, -15px) scale(1.05); 
            opacity: 0.7;
            filter: blur(20px);
          }
          80% { 
            transform: translate(-15px, 8px) scale(0.95); 
            opacity: 0.6;
            filter: blur(16px);
          }
        }
        @keyframes foodFloat1 {
          0%, 100% { 
            transform: translateY(0) rotate(0deg); 
            opacity: 0.9;
          }
          50% { 
            transform: translateY(-15px) rotate(5deg); 
            opacity: 1;
          }
        }
        @keyframes foodFloat2 {
          0%, 100% { 
            transform: translateY(0) rotate(0deg); 
            opacity: 0.9;
          }
          50% { 
            transform: translateY(-12px) rotate(-5deg); 
            opacity: 1;
          }
        }
        @keyframes foodFloat3 {
          0%, 100% { 
            transform: translateY(0) scale(1); 
            opacity: 0.9;
          }
          50% { 
            transform: translateY(-10px) scale(1.05); 
            opacity: 1;
          }
        }

        /* Mobile Responsiveness */
        @media (max-width: 768px) {
          .hero-title {
            font-size: 36px !important;
          }
          .hero-subtitle {
            font-size: 16px !important;
          }
          .contact-info-card {
            padding: 24px !important;
          }
          .contact-info-card h3 {
            font-size: 18px !important;
          }
          .contact-form-container {
            padding: 24px !important;
          }
          .form-title {
            font-size: 24px !important;
          }
          .hours-card {
            padding: 24px !important;
          }
          .hours-title {
            font-size: 20px !important;
          }
          .map-container {
            height: 280px !important;
          }
          .retro-corner {
            width: 60px !important;
            height: 60px !important;
          }
        }

        @media (max-width: 480px) {
          .hero-section {
            padding-top: 100px !important;
            padding-bottom: 60px !important;
          }
          .hero-title {
            font-size: 28px !important;
            margin-bottom: 16px !important;
          }
          .hero-subtitle {
            font-size: 15px !important;
          }
          .decoration-img {
            width: 100px !important;
            margin-top: 16px !important;
            margin-bottom: 24px !important;
          }
          .contact-info-card {
            padding: 20px !important;
            margin:0px 20px;
          }
          .icon-badge {
            width: 50px !important;
            height: 50px !important;
            margin-bottom: 16px !important;
          }
          .contact-form-container {
            padding: 20px !important;
            border-radius: 8px !important;
          }
          .hours-card {
            padding: 20px !important;
            border-radius: 8px !important;
          }
          .form-input {
            font-size: 16px !important; /* Prevents zoom on iOS */
          }
          .btn-submit {
            padding: 12px !important;
            font-size: 14px !important;
          }
        }
      `}</style>

        {/* Hero Header */}
        <section className="hero-section" style={{
          background: 'linear-gradient(180deg, #000000 0%, #0d0d0d 100%)',
          paddingTop: '140px',
          paddingBottom: '80px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Latte background image */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            // backgroundImage: `url(${latteImg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.2,
            pointerEvents: 'none',
          }} />

          {/* Gradient overlay for better text readability */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(13,13,13,0.8) 100%)',
            pointerEvents: 'none',
          }} />

          {/* Enhanced decorative bokeh circles with animations */}
          <div className="bokeh-circle" style={{
            position: 'absolute',
            top: '15%',
            left: '10%',
            width: '120px',
            height: '120px',
            background: 'radial-gradient(circle, rgba(201, 187, 160, 0.25) 0%, rgba(201, 187, 160, 0.1) 40%, transparent 70%)',
            borderRadius: '50%',
            filter: 'blur(25px)',
            pointerEvents: 'none',
            animation: 'bokehFloat1 6s ease-in-out infinite',
          }} />
          <div className="bokeh-circle" style={{
            position: 'absolute',
            top: '25%',
            right: '15%',
            width: '90px',
            height: '90px',
            background: 'radial-gradient(circle, rgba(201, 187, 160, 0.3) 0%, rgba(201, 187, 160, 0.12) 40%, transparent 70%)',
            borderRadius: '50%',
            filter: 'blur(20px)',
            pointerEvents: 'none',
            animation: 'bokehFloat2 8s ease-in-out infinite 1s',
          }} />
          <div className="bokeh-circle" style={{
            position: 'absolute',
            bottom: '20%',
            left: '20%',
            width: '70px',
            height: '70px',
            background: 'radial-gradient(circle, rgba(201, 187, 160, 0.28) 0%, rgba(201, 187, 160, 0.15) 40%, transparent 70%)',
            borderRadius: '50%',
            filter: 'blur(18px)',
            pointerEvents: 'none',
            animation: 'bokehFloat3 7s ease-in-out infinite 2s',
          }} />
          <div className="bokeh-circle" style={{
            position: 'absolute',
            top: '50%',
            left: '5%',
            width: '60px',
            height: '60px',
            background: 'radial-gradient(circle, rgba(201, 187, 160, 0.22) 0%, rgba(201, 187, 160, 0.08) 40%, transparent 70%)',
            borderRadius: '50%',
            filter: 'blur(15px)',
            pointerEvents: 'none',
            animation: 'bokehFloat1 9s ease-in-out infinite 3s',
          }} />
          <div className="bokeh-circle" style={{
            position: 'absolute',
            bottom: '30%',
            right: '8%',
            width: '100px',
            height: '100px',
            background: 'radial-gradient(circle, rgba(201, 187, 160, 0.26) 0%, rgba(201, 187, 160, 0.11) 40%, transparent 70%)',
            borderRadius: '50%',
            filter: 'blur(22px)',
            pointerEvents: 'none',
            animation: 'bokehFloat2 7.5s ease-in-out infinite 1.5s',
          }} />
          <div className="bokeh-circle" style={{
            position: 'absolute',
            top: '40%',
            right: '25%',
            width: '50px',
            height: '50px',
            background: 'radial-gradient(circle, rgba(201, 187, 160, 0.24) 0%, rgba(201, 187, 160, 0.09) 40%, transparent 70%)',
            borderRadius: '50%',
            filter: 'blur(12px)',
            pointerEvents: 'none',
            animation: 'bokehFloat3 8.5s ease-in-out infinite 2.5s',
          }} />

       
          <div className="container" style={{ position: 'relative', zIndex: 1 , paddingTop:'60px'}}>
            <span className="text-clay form-label" style={{ 
              fontSize: '10px', 
              fontFamily: 'sans-serif', 
              letterSpacing: '5px', 
              fontWeight: 'bold', 
              display: 'inline-block' 
            }}>
              GET IN TOUCH
            </span>
            <img 
              src={decorationImg} 
              alt="Decoration" 
              className="decoration-img"
              style={{ 
                marginTop: '20px', 
                marginBottom: '32px', 
                width: '120px', 
                height: 'auto',
                display: 'block',
                marginLeft: 'auto',
                marginRight: 'auto'
              }} 
            />
            <h1 className="hero-title" style={{ 
              color: 'white',
              display:'flex',
                            alignItems: 'center',
              justifyContent: 'center',
 
              fontSize: 'clamp(36px, 5vw, 56px)',
              marginBottom: '20px',
              letterSpacing: '2px',
              gap:'10px',
              lineHeight: '1.2'
            }}>
              Contact <span style={{ color: '#c9bba0' }}>Aurea</span>
                            
                                          <img src={icecream} alt="pizza" style={{ width: '60px',borderRadius:'50px',marginLeft:'-10px' ,filter: 'opacity(1)' }} />
                            
              
            </h1>
            <p className="hero-subtitle" style={{ 
              color: 'rgba(255, 255, 255, 0.7)', 
              fontSize: '18px',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: '1.6',
              padding: '0 20px'
            }}>
              We'd love to hear from you. Visit us, call us, or send us a message
            </p>
          </div>
        </section>

        {/* Contact Info Cards Section */}
        <section className="section pad" style={{ 
          background: 'linear-gradient(180deg, #0d0d0d 0%, #17110C 100%)',
          position: 'relative'
        }}>
          <div className="container">
            <div className="grid saga grid-cols-3 md-grid-cols-2 sm-grid-cols-1 gap-6" style={{ marginBottom: '64px' }}>
              {/* Location Card */}
              <div className="contact-info-card" style={{
                background: 'rgba(201, 187, 160, 0.03)',
                border: '1px solid rgba(201, 187, 160, 0.15)',
                borderRadius: '8px',
                padding: '32px',
                textAlign: 'center'
              }}>
                <div className="icon-badge" style={{
                  width: '60px',
                  height: '60px',
                  margin: '0 auto 20px',
                  background: 'rgba(201, 187, 160, 0.1)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <MapPin size={28} color="#c9bba0" />
                </div>
                <h3 style={{
                  color: '#c9bba0',
                  fontSize: '20px',
                  marginBottom: '12px',
                  letterSpacing: '0.5px'
                }}>
                  Visit Us
                </h3>
                <p style={{
                  color: 'rgba(231, 220, 199, 0.8)',
                  margin: 0,
                  fontSize: '15px',
                  lineHeight: '1.6'
                }}>
                  123 Coffee Lane<br />
                  Brew City, BC 12345
                </p>
              </div>

              {/* Phone Card */}
              <div className="contact-info-card" style={{
                background: 'rgba(201, 187, 160, 0.03)',
                border: '1px solid rgba(201, 187, 160, 0.15)',
                borderRadius: '8px',
                padding: '32px',
                textAlign: 'center'
              }}>
                <div className="icon-badge" style={{
                  width: '60px',
                  height: '60px',
                  margin: '0 auto 20px',
                  background: 'rgba(201, 187, 160, 0.1)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Phone size={28} color="#c9bba0" />
                </div>
                <h3 style={{
                  color: '#c9bba0',
                  fontSize: '20px',
                  marginBottom: '12px',
                  letterSpacing: '0.5px'
                }}>
                  Call Us
                </h3>
                <p style={{
                  color: 'rgba(231, 220, 199, 0.8)',
                  margin: 0,
                  fontSize: '15px',
                  lineHeight: '1.6'
                }}>
                  (555) 123-4567<br />
                  <span style={{ fontSize: '13px', opacity: 0.7 }}>Mon-Fri: 7AM-7PM</span>
                </p>
              </div>

              {/* Email Card */}
              <div className="contact-info-card" style={{
                background: 'rgba(201, 187, 160, 0.03)',
                border: '1px solid rgba(201, 187, 160, 0.15)',
                borderRadius: '8px',
                padding: '32px',
                textAlign: 'center'
              }}>
                <div className="icon-badge" style={{
                  width: '60px',
                  height: '60px',
                  margin: '0 auto 20px',
                  background: 'rgba(201, 187, 160, 0.1)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Mail size={28} color="#c9bba0" />
                </div>
                <h3 style={{
                  color: '#c9bba0',
                  fontSize: '20px',
                  marginBottom: '12px',
                  letterSpacing: '0.5px'
                }}>
                  Email Us
                </h3>
                <p style={{
                  color: 'rgba(231, 220, 199, 0.8)',
                  margin: 0,
                  fontSize: '15px',
                  lineHeight: '1.6'
                }}>
                  hello@aurea.cafe<br />
                  <span style={{ fontSize: '13px', opacity: 0.7 }}>We reply within 24hrs</span>
                </p>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid md-grid-cols-2 gap-12 items-start">
              {/* Left Column - Form */}
              <div className="contact-form-container" style={{
                background: 'rgba(201, 187, 160, 0.02)',
                border: '2px solid rgba(231, 220, 199, 0.2)',
                borderRadius: '12px',
                padding: 'clamp(32px, 5vw, 48px)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                {/* Decorative corners - All 4 corners */}
                <img src="/images/retro-corner.png" alt="" className="retro-corner retro-corner-tl" style={{ position: 'absolute', top: 0, left: 0, width: '80px', height: '80px', objectFit: 'contain', pointerEvents: 'none', opacity: 1 }} />
                <img src="/images/retro-corner.png" alt="" className="retro-corner retro-corner-tr" style={{ position: 'absolute', top: 0, right: 0, width: '80px', height: '80px', objectFit: 'contain', transform: 'scaleX(-1)', pointerEvents: 'none', opacity: 1 }} />
                <img src="/images/retro-corner.png" alt="" className="retro-corner retro-corner-bl" style={{ position: 'absolute', bottom: 0, left: 0, width: '80px', height: '80px', objectFit: 'contain', transform: 'scaleY(-1)', pointerEvents: 'none', opacity: 1}} />
                <img src="/images/retro-corner.png" alt="" className="retro-corner retro-corner-br" style={{ position: 'absolute', bottom: 0, right: 0, width: '80px', height: '80px', objectFit: 'contain', transform: 'scale(-1, -1)', pointerEvents: 'none', opacity: 1 }} />

                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ marginBottom: '32px' }}>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '16px'
                    }}>
                      <MessageCircle size={24} color="#c9bba0" />
                      <h2 className="form-title" style={{
                        color: 'white',
                        fontSize: '28px',
                        margin: 0,
                        letterSpacing: '0.5px'
                      }}>
                        Send a Message
                      </h2>
                    </div>
                    <p style={{
                      color: 'rgba(231, 220, 199, 0.7)',
                      margin: 0,
                      fontSize: '15px',
                      lineHeight: '1.6'
                    }}>
                      Have a question or feedback? We're here to help and would love to hear from you.
                    </p>
                  </div>

                  {status.success && (
                    <div style={{ 
                      padding: '16px 20px', 
                      background: 'rgba(201, 187, 160, 0.1)', 
                      border: '1px solid #c9bba0', 
                      color: '#c9bba0', 
                      borderRadius: '8px', 
                      marginBottom: '24px',
                      fontSize: '14px',
                      lineHeight: '1.5'
                    }}>
                      ✓ Thank you! Your message has been sent successfully. We'll get back to you soon.
                    </div>
                  )}
                  
                  {status.error && (
                    <div style={{ 
                      padding: '16px 20px', 
                      background: 'rgba(255, 107, 107, 0.1)', 
                      border: '1px solid #ff6b6b', 
                      color: '#ff6b6b', 
                      borderRadius: '8px', 
                      marginBottom: '24px',
                      fontSize: '14px'
                    }}>
                      {status.error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label className="form-label" style={{ color: '#c9bba0', fontSize: '13px', fontWeight: '500' }}>
                        Your Name *
                      </label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        required 
                        style={{
                          background: 'rgba(201, 187, 160, 0.05)',
                          border: '1px solid rgba(201, 187, 160, 0.2)',
                          padding: '14px 16px',
                          fontSize: '15px'
                        }}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" style={{ color: '#c9bba0', fontSize: '13px', fontWeight: '500' }}>
                        Email Address *
                      </label>
                      <input 
                        type="email" 
                        className="form-input" 
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        required 
                        style={{
                          background: 'rgba(201, 187, 160, 0.05)',
                          border: '1px solid rgba(201, 187, 160, 0.2)',
                          padding: '14px 16px',
                          fontSize: '15px'
                        }}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" style={{ color: '#c9bba0', fontSize: '13px', fontWeight: '500' }}>
                        Your Message *
                      </label>
                      <textarea 
                        className="form-input" 
                        rows="5"
                        placeholder="Tell us what's on your mind..."
                        value={formData.message}
                        onChange={e => setFormData({...formData, message: e.target.value})}
                        required 
                        style={{ 
                          resize: 'vertical',
                          background: 'rgba(201, 187, 160, 0.05)',
                          border: '1px solid rgba(201, 187, 160, 0.2)',
                          padding: '14px 16px',
                          fontSize: '15px',
                          minHeight: '140px'
                        }}
                      />
                    </div>
                    <button 
                      type="submit" 
                      className="btn btn-primary btn-submit" 
                      disabled={status.loading}
                      style={{ 
                        width: '100%', 
                        marginTop: '8px',
                        padding: '14px',
                        fontSize: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px'
                      }}
                    >
                      {status.loading ? (
                        'Sending...'
                      ) : (
                        <>
                          <Send size={18} />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>

              {/* Right Column - Hours & Map */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
                {/* Business Hours */}
                <div className="hours-card" style={{
                  background: 'rgba(201, 187, 160, 0.02)',
                  border: '2px solid rgba(231, 220, 199, 0.2)',
                  borderRadius: '12px',
                  padding: 'clamp(32px, 5vw, 40px)',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  {/* Decorative corners - All 4 corners */}
                  <img src="/images/retro-corner.png" alt="" className="retro-corner retro-corner-tl" style={{ position: 'absolute', top: 0, left: 0, width: '80px', height: '80px', objectFit: 'contain', pointerEvents: 'none', opacity: 1 }} />
                  <img src="/images/retro-corner.png" alt="" className="retro-corner retro-corner-tr" style={{ position: 'absolute', top: 0, right: 0, width: '80px', height: '80px', objectFit: 'contain', transform: 'scaleX(-1)', pointerEvents: 'none', opacity: 1 }} />
                  <img src="/images/retro-corner.png" alt="" className="retro-corner retro-corner-bl" style={{ position: 'absolute', bottom: 0, left: 0, width: '80px', height: '80px', objectFit: 'contain', transform: 'scaleY(-1)', pointerEvents: 'none', opacity: 1 }} />
                  <img src="/images/retro-corner.png" alt="" className="retro-corner retro-corner-br" style={{ position: 'absolute', bottom: 0, right: 0, width: '80px', height: '80px', objectFit: 'contain', transform: 'scale(-1, -1)', pointerEvents: 'none', opacity: 1 }} />

                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      marginBottom: '24px'
                    }}>
                      <Clock size={24} color="#c9bba0" />
                      <h3 className="hours-title" style={{
                        color: 'white',
                        fontSize: '24px',
                        margin: 0,
                        letterSpacing: '0.5px'
                      }}>
                        Business Hours
                      </h3>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                      <div className="hours-row" style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '14px 0',
                        borderBottom: '1px solid rgba(201, 187, 160, 0.1)',
                        transition: 'all 0.2s ease'
                      }}>
                        <span style={{ color: 'rgba(231, 220, 199, 0.7)', fontSize: '15px' }}>Monday - Friday</span>
                        <span style={{ color: '#c9bba0', fontSize: '15px', fontWeight: '500' }}>7:00 AM - 7:00 PM</span>
                      </div>
                      <div className="hours-row" style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '14px 0',
                        borderBottom: '1px solid rgba(201, 187, 160, 0.1)',
                        transition: 'all 0.2s ease'
                      }}>
                        <span style={{ color: 'rgba(231, 220, 199, 0.7)', fontSize: '15px' }}>Saturday</span>
                        <span style={{ color: '#c9bba0', fontSize: '15px', fontWeight: '500' }}>8:00 AM - 8:00 PM</span>
                      </div>
                      <div className="hours-row" style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '14px 0',
                        transition: 'all 0.2s ease'
                      }}>
                        <span style={{ color: 'rgba(231, 220, 199, 0.7)', fontSize: '15px' }}>Sunday</span>
                        <span style={{ color: '#c9bba0', fontSize: '15px', fontWeight: '500' }}>8:00 AM - 6:00 PM</span>
                      </div>
                    </div>

                    <div style={{
                      marginTop: '24px',
                      padding: '16px',
                      background: 'rgba(201, 187, 160, 0.05)',
                      borderRadius: '8px',
                      border: '1px solid rgba(201, 187, 160, 0.1)'
                    }}>
                      <p style={{
                        color: 'rgba(231, 220, 199, 0.8)',
                        margin: 0,
                        fontSize: '14px',
                        lineHeight: '1.6'
                      }}>
                        💡 <strong style={{ color: '#c9bba0' }}>Pro tip:</strong> Visit us during off-peak hours (2-4 PM) for a quieter, more relaxed experience.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="map-container" style={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: '2px solid rgba(231, 220, 199, 0.2)',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
                  height: '350px'
                }}>
                  <iframe 
                    title="Cafe Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11126.969299479388!2d-122.3364!3d47.6101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDM2JzM2LjQiTiAxMjLCsDIwJzExLjAiVw!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0, width:'100%',height:'100%', filter: 'grayscale(1) invert(92%) hue-rotate(180deg) brightness(0.95) contrast(0.9)' }} 
                    allowFullScreen="" 
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Decorative Section with Chalk Food Background */}
        <section style={{
          position: 'relative',
          background: 'linear-gradient(180deg, #17110C 0%, #0d0d0d 100%)',
          padding: '80px 0',
          overflow: 'hidden'
        }}>
          {/* Chalk food illustration — left side (flipped) */}
          <div style={{
            position: 'absolute',
            bottom:'-15px',
            left: 0,
            width: '375px',
            height: '600px',
            backgroundImage: 'url(/images/chalk-food-bg.png)',
            backgroundSize: '860px auto',
            backgroundPosition: 'right center',
            backgroundRepeat: 'no-repeat',
            opacity: 0.6,
            mixBlendMode: 'screen',
            pointerEvents: 'none',
            zIndex: 0,
            transform: 'scaleX(-1)',
          }} />
          
          {/* Chalk food illustration — right side */}
          <div className='food-opa' style={{
         position: 'absolute',
        bottom:'-15px',
          right: 0,
          width: '205px',
          height: '600px  ',
          backgroundImage: 'url(/images/chalk-food-bg.png)',
          backgroundSize: '860px auto',
          backgroundPosition: 'right center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.6,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          zIndex: 0,
          }} />

          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ textAlign: 'center', flexDirection: 'column', alignItems: 'center' }}>
              <span className="text-clay form-label" style={{ 
                fontSize: '10px', 
                fontFamily: 'sans-serif', 
                letterSpacing: '5px', 
                fontWeight: 'bold', 
                display: 'inline-block' 
              }}>
                VISIT US TODAY
              </span>
              <img 
                src={decorationImg} 
                alt="Decoration" 
                style={{ 
                  marginTop: '16px', 
                  marginBottom: '20px', 
                  width: '120px', 
                  height: 'auto',
                  display: 'block',
                  marginLeft: 'auto',
                  marginRight: 'auto'
                }} 
              />
              <h2 style={{ 
                fontSize: 'clamp(32px, 4vw, 48px)', 
                marginTop: '0px',
                color: 'white',
                marginBottom: '16px',
                letterSpacing: '1px'
              }}>
                We're Ready To Serve You
              </h2>
              <p style={{ 
                textAlign: 'center', 
                margin: '16px auto 0', 
                maxWidth: '600px',
                color: 'rgba(231, 220, 199, 0.8)',
                fontSize: '16px',
                lineHeight: '1.8',
                padding: '0 20px'
              }}>
                Whether you're looking for a quiet place to work, a cozy spot to meet friends, or simply the perfect cup of coffee, Aurea is here for you.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;
