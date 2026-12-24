import AboutSection from '../components/AboutSection';
import decorationImg from '../assets/decoration-cropped.png';

const About = () => {
  return (
    <>
      <style>{`
        .value-card {
          transition: all 0.3s ease;
        }
        .value-card:hover {
          transform: translateY(-8px);
          border-color: rgba(201, 187, 160, 0.3) !important;
          background: rgba(201, 187, 160, 0.06) !important;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }
        /* Fix About page hero visibility on small screens */
        @media (max-width: 370px) {
          section[style*="backgroundColor"] {
            padding-top: 100px !important;
            min-height: 100px !important;
          }
        }
        @media (max-width: 450px) {
          section[style*="backgroundColor"] {
            padding-top: 110px !important;
          }
        }
      `}</style>
      
      <div className="animate-fade-in">
      {/* Black Header Section */}
      <section style={{
        backgroundColor:'black',
        paddingTop: '140px',
        paddingBottom: '0px',
        textAlign: 'center'
      }}>
        
      </section>

      {/* About Section */}
      <AboutSection />

      {/* The Aurea Philosophy - Redesigned */}
      <section className="section height bg-walnut-deep" style={{ 
        position: 'relative', 
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #17110C 0%, #0d0d0d 100%)'
      }}>
        {/* Decorative background elements */}
        <div className='food-opa' style={{
           position: 'absolute',
          // top: 0,
          bottom:'0px',
          right: 0,
          width: '205px',
          height: '560px',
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
          {/* Section Header */}
          <div className="section-head" style={{ 
            textAlign: 'center', 
            flexDirection: 'column', 
            alignItems: 'center', 
            marginBottom: '32px' 
          }}>
            <span className="text-clay form-label" style={{ 
              fontSize: '10px', 
              fontFamily: 'sans-serif', 
              letterSpacing: '5px', 
              fontWeight: 'bold', 
              display: 'inline-block' 
            }}>
              The Aurea Philosophy
            </span>
            <img 
              src={decorationImg} 
              alt="Decoration" 
              className="decoration-img" 
              style={{ 
                marginTop: '16px', 
                marginBottom: '20px', 
                width: '120px', 
                height: 'auto' 
              }} 
            />
            <h2 className="section-title" style={{ 
              fontSize: 'clamp(32px, 4vw, 48px)', 
              marginTop: '0px',
              color: 'white'
            }}>
            </h2>
          </div>

          {/* Content Grid */}
          <div className="grid md-grid-cols-2 gap-16 items-center">
            {/* Left: Images */}
            <div className="grid grid-cols-2 gap-4">
              <div style={{ 
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '8px',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
              }}>
                <img 
                  src="/images/element-840485612-1789746809350.jpg.jpeg" 
                  alt="Barista crafting coffee" 
                  style={{ 
                    width: '100%', 
                    height: '350px', 
                    objectFit: 'cover',
                    display: 'block'
                  }} 
                />
              </div>
              <div style={{ 
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '8px',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                marginTop: '48px'
              }}>
                <img 
                  src="/images/element-843209332-1789746801221.jpg.jpeg" 
                  alt="Artisanal coffee" 
                  style={{ 
                    width: '100%', 
                    height: '350px', 
                    objectFit: 'cover',
                    display: 'block'
                  }} 
                />
              </div>
            </div>

            {/* Right: Text Content */}
            <div>
              <p className="text-travertine-dim mb-6" style={{ 
                fontSize: '18px',
                lineHeight: '1.8',
                color: 'rgba(231, 220, 199, 0.9)'
              }}>
                At Aurea, we believe that coffee is more than just a morning routine; it's a <span style={{ color: '#c9bba0', fontWeight: '500' }}>ritual of connection</span>. Founded with a passion for ethically sourced beans and artisanal craftsmanship, our cafe is designed to be a sanctuary in the bustling city.
              </p>
              <p className="text-travertine-dim mb-6" style={{ 
                fontSize: '18px',
                lineHeight: '1.8',
                color: 'rgba(231, 220, 199, 0.9)'
              }}>
                Every detail of our space, from the warm walnut textures to the travertine accents, has been thoughtfully curated to provide a grounded, inviting atmosphere.
              </p>
              <p className="text-travertine-dim" style={{ 
                fontSize: '18px',
                lineHeight: '1.8',
                color: 'rgba(231, 220, 199, 0.9)'
              }}>
                We work directly with local farmers to ensure every cup tells a story of <span style={{ color: '#c9bba0', fontWeight: '500' }}>sustainability and quality</span>.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Core Values - Redesigned */}
      <section className="section" style={{ 
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #0d0d0d 0%, #17110C 100%)',
        borderTop: '1px solid rgba(201, 187, 160, 0.1)'
      }}>
        {/* Decorative background elements */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '300px',
          height: '560px',
          backgroundImage: 'url(/images/chalk-food-bg.png)',
          backgroundSize: '860px auto',
          backgroundPosition: 'left center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.6,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          zIndex: 0,
          // transform: 'scaleX(-1)',
        }} />

        <div className="container con" style={{ position: 'relative', zIndex: 1 }}>
          {/* Section Header */}
          <div className="section-head" style={{ 
            textAlign: 'center', 
            flexDirection: 'column', 
            alignItems: 'center', 
            marginBottom: '64px' 
          }}>
            <span className="text-clay form-label" style={{ 
              fontSize: '10px', 
              fontFamily: 'sans-serif', 
              letterSpacing: '5px', 
              fontWeight: 'bold', 
              display: 'inline-block' 
            }}>
              WHAT DRIVES US
            </span>
            <img 
              src={decorationImg} 
              alt="Decoration" 
              className="decoration-img" 
              style={{ 
                marginTop: '16px', 
                marginBottom: '20px', 
                width: '120px', 
                height: 'auto' 
              }} 
            />
            <h2 className="section-title" style={{ 
              fontSize: 'clamp(32px, 4vw, 48px)', 
              marginTop: '0px',
              color: 'white'
            }}>
              Our Core Values
            </h2>
            <p className="section-intro" style={{ 
              textAlign: 'center', 
              margin: '16px auto 0', 
              maxWidth: '600px',
              color: 'rgba(231, 220, 199, 0.7)'
            }}>
              Three principles that guide every decision we make and every cup we serve
            </p>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-3 md-grid-cols-2 sm-grid-cols-1 gap-8">
            {/* Quality */}
            <div style={{
              background: 'rgba(201, 187, 160, 0.03)',
              border: '1px solid rgba(201, 187, 160, 0.15)',
              borderRadius: '8px',
              padding: 'clamp(32px, 4vw, 48px)',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'hidden'
            }}
            className="value-card">
              {/* Number Badge */}
           
              
              <h3 style={{ 
                color: '#c9bba0',
                fontSize: '24px',
                marginBottom: '20px',
                marginTop: '12px',
                letterSpacing: '1px'
              }}>
                Quality
              </h3>
              <p style={{ 
                color: 'rgba(231, 220, 199, 0.8)',
                margin: 0,
                fontSize: '16px',
                lineHeight: '1.7'
              }}>
                Uncompromising standards in every bean we roast and every pastry we bake.
              </p>
            </div>

            {/* Community */}
            <div style={{
              background: 'rgba(201, 187, 160, 0.03)',
              border: '1px solid rgba(201, 187, 160, 0.15)',
              borderRadius: '8px',
              padding: 'clamp(32px, 4vw, 48px)',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'hidden'
            }}
            className="value-card">
              {/* Number Badge */}
             
              
              <h3 style={{ 
                color: '#c9bba0',
                fontSize: '24px',
                marginBottom: '20px',
                marginTop: '12px',
                letterSpacing: '1px'
              }}>
                Community
              </h3>
              <p style={{ 
                color: 'rgba(231, 220, 199, 0.8)',
                margin: 0,
                fontSize: '16px',
                lineHeight: '1.7'
              }}>
                A space where neighbors become friends and ideas come to life.
              </p>
            </div>

            {/* Sustainability */}
            <div style={{
              background: 'rgba(201, 187, 160, 0.03)',
              border: '1px solid rgba(201, 187, 160, 0.15)',
              borderRadius: '8px',
              padding: 'clamp(32px, 4vw, 48px)',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'hidden'
            }}
            className="value-card">
              {/* Number Badge */}
             
              
              <h3 style={{ 
                color: '#c9bba0',
                fontSize: '24px',
                marginBottom: '20px',
                marginTop: '12px',
                letterSpacing: '1px'
              }}>
                Sustainability
              </h3>
              <p style={{ 
                color: 'rgba(231, 220, 199, 0.8)',
                margin: 0,
                fontSize: '16px',
                lineHeight: '1.7'
              }}>
                Mindful practices that respect our planet and the people who farm our coffee.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
    </>
  );
};

export default About;


// Add this style tag at the end of the file for hover effects
const aboutPageStyles = `
  .value-card:hover {
    transform: translateY(-8px);
    border-color: rgba(201, 187, 160, 0.3) !important;
    background: rgba(201, 187, 160, 0.06) !important;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  }
`;
