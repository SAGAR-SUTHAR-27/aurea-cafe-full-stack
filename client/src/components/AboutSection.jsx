import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall } from 'lucide-react';
import decorationImg from '../assets/decoration-cropped.png';

const AboutSection = () => {
  return (
    <section className=" our-story our-story2 relative overflow-hidden" style={{ background: 'linear-gradient( rgb(0, 0, 0) 0%,  rgb(23, 17, 12) 100%)' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '50px',
          alignItems: 'center',
          marginBottom:'70px'
        }}>
          {/* LEFT SIDE */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            {/* 1. OUR STORY */}
            <span style={{
              fontSize: '11px',
              fontFamily: 'sans-serif',
              letterSpacing: '5px',
              fontWeight: 'bold',
              color: 'var(--travertine-dim)',
              textTransform: 'uppercase'
            }}>
              OUR STORY
            </span>

            {/* 2. SYMBOL */}
            <img
              src={decorationImg}
              alt="Decoration Symbol"
              style={{ marginTop: '12px', marginBottom: '20px', width: '110px', height: 'auto' }}
            />

            {/* 3. TITLE */}
            <h2 style={{
              fontSize: 'clamp(36px, 4.5vw, 54px)',
              lineHeight: 1.15,
              color: 'white',
              letterSpacing: '0.5px',
              margin: '0 0 20px 0',
              fontfamily: 'var(--font-supporting)',
            }}>
              Every Flavor<br />
              <span style={{ color: 'white' }}>Tells A Story</span>
            </h2>

            {/* 4. DESCRIPTION */}
            <p style={{
              color: 'white',
              fontSize: '16px',
              lineHeight: 1.8,
              margin: '0 0 20px 0',
              maxWidth: '520px'
            }}>
              Aurea was born from a simple belief: coffee and dining should be an experience, not just a routine. Our space is meticulously designed with warm walnut tones and travertine textures to evoke a sense of grounded tranquility.
            </p>

            <p style={{
              color: 'white',
              fontSize: '15px',
              lineHeight: 1.7,
              margin: '0 0 36px 0',
              maxWidth: '520px'
            }}>
              Whether you are settling in for deep work or sharing a slow afternoon with loved ones, we have created the perfect backdrop for your daily rituals.
            </p>

            {/* 5. BOOK THROUGH CALL & 6. READ MORE */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '18px',
              width: '100%'
            }}>
              {/* BOOK THROUGH CALL WIDGET */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '12px 20px',

              }}>

                <div style={{ textAlign: 'center' }}>
                  <span style={{
                    display: 'block',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    fontFamily: 'sans-serif',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    color: 'white',
                    fontWeight: '600',
                    marginBottom: '2px'
                  }}>
                    Book Through Call
                  </span>
                  <a
                    href="tel:+8685234664"
                    style={{
                      fontSize: '18px',
                      fontFamily: 'sans-serif',
                      fontWeight: 'bold',
                      color: 'var(--travertine-dim)',
                      textDecoration: 'none',
                      letterSpacing: '0.5px',
                      textAlign: 'center'
                    }}
                  >
                    +86 852 346 64
                  </a>
                </div>
              </div>

              {/* READ MORE BUTTON */}
              <Link to="/about" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px' }}>
                READ MORE
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE — IMAGE */}
          <div className='about-img' style={{ position: 'relative', maxWidth: '520px', justifySelf: 'center'}}>
            <div style={{
              position: 'relative',
              borderRadius: '10px',
              border: '3px solid rgba(231, 220, 199, 0.5)',
              // padding: '10px',
              background: 'rgba(24, 18, 13, 0.8)',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6)'
            }}>
              <img
                src="/images/element-1275490749-1789746664091.jpg.jpeg"
                alt="Aurea Cafe Story Interior"
                style={{
                  width: '100%',
                  height: 'auto',
                  maxHeight: '500px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                  display: 'block'
                }}
              />
            </div>

            {/* ── Since 1995 Rotating Badge ── */}
            <div style={{
              position: 'absolute',
              top: '-50px',
              right: '-50px',
              width: '160px',
              height: '160px',
              zIndex: 10,
            }}>
              <style>{`
                @keyframes spin-badge {
                  from { transform: rotate(0deg); }
                  to   { transform: rotate(360deg); }
                }
              `}</style>

              {/* Outer rotating ring with text */}
              <svg
                viewBox="0 0 160 160"
               
className='sagar'
                style={{ animation: 'spin-badge 10s linear infinite' }}
              >
                <defs>
                  <path
                    id="circle-text-path"
                    d="M 80,80 m -56,0 a 56,56 0 1,1 112,0 a 56,56 0 1,1 -112,0"
                  />
                </defs>
                {/* Dashed border ring */}
                {/* <circle
                  cx="80" cy="80" r="56"
                  fill="none"
                  stroke="rgba(201,187,160,0.7)"
                  strokeWidth="1.4"
                  strokeDasharray="3 4"
                /> */}
                {/* Circular rotating text */}
                <text
                  fontFamily="sans-serif"
                  fontSize="10"
                  fontWeight="700"
                  letterSpacing="3.5"
                  fill="#C9BBA0"
                >
                  <textPath href="#circle-text-path">
                    FRESH ENVIRONMENT · · QUALITY FOOD · · &nbsp;
                  </textPath>
                </text>
              </svg>

              {/* Static inner circle content */}
              <div className='ring' style={{

              }}>
                <span className='badge-text' style={{
                  fontFamily: 'var(--font-primary)',
                  letterSpacing: '2px',
                  // fontSize: '15px',
                  color: 'white',
                  textTransform: 'uppercase',
                  lineHeight: 1,
                }}>since</span>
                <span className='badge-text2' style={{
                  fontFamily: 'var(--font-primary)',
                  fontWeight: '200',
                  // fontSize: '15px',
                  color: 'white',
                  letterSpacing: '1.5px',
                  lineHeight: 1.1,
                }}>2016</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
