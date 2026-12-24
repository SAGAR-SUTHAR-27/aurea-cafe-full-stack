import { useState } from 'react';
import { X, ZoomIn, Camera } from 'lucide-react';
import decorationImg from '../assets/decoration-cropped.png';
import burgerIcon from '../assets/food-icon/burger.png';
import donutIcon from '../assets/food-icon/donut.png';
import icecreamIcon from '../assets/food-icon/icecream.png';
import pizzaIcon from '../assets/food-icon/pizza.png';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  // Gallery images with more details
  const images = [
    { src: '/images/element-1077501519-1789746715525.jpg.jpeg', title: 'Artisan Espresso', description: 'Hand-crafted with precision' },
    { src: '/images/element-1346356396-1789746926910.jpg.jpeg', title: 'Fresh Pastries', description: 'Baked daily in-house' },
    { src: '/images/element-447251416-1789746785994.jpg.jpeg', title: 'Pour Over', description: 'Precision brewing method' },
    { src: '/images/element-544519807-1789746771222.jpg.jpeg', title: 'Cafe Interior', description: 'Warm and inviting space' },
    { src: '/images/element-879429636-1789746726879.jpg.jpeg', title: 'Breakfast Plate', description: 'Fresh seasonal ingredients' },
    { src: '/images/element-1275490749-1789746685206.jpg.jpeg', title: 'Cold Brew', description: 'Slow-steeped perfection' },
    { src: '/images/element-11384930-1789746871920.jpg.jpeg', title: 'Cozy Corner', description: 'Your perfect reading spot' },
    { src: '/images/88bce957-abfa-488f-ad8d-b4663bb2e023.webp', title: 'Cheesecake', description: 'Creamy perfection' },
    { src: '/images/element-843209332-1789746801221.jpg.jpeg', title: 'Coffee Beans', description: 'Ethically sourced' },
    { src: '/images/01a0ecbb-6761-7d5c-852e-518cfc8726f6.webp', title: 'Avocado Toast', description: 'Fresh and delicious' },
    { src: '/images/19d9a834-d18c-464c-bb5e-4fbd8a58fc45.webp', title: 'Breakfast Platter', description: 'Morning perfection' },
    { src: '/images/acc72074-f795-447b-b3b4-9527ecbcadc7.webp', title: 'Buttery Croissant', description: 'Flaky and golden' },
    { src: '/images/1b4502e6-8857-4599-b747-10697f434f60.webp', title: 'Pain au Chocolat', description: 'Rich dark chocolate' },
  ];

  return (
    <>
      <style>{`
        .gallery-item {
          position: relative;
          overflow: hidden;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .gallery-item::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.7) 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: 1;
        }
        
        .gallery-item:hover::before {
          opacity: 1;
        }
        
        .gallery-item:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
        }
        
        .gallery-item img {
          transition: transform 0.3s ease;
        }
        
        .gallery-item:hover img {
          transform: scale(1.05);
        }
        
        .gallery-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 20px;
          z-index: 2;
          opacity: 0;
          transform: translateY(10px);
          transition: all 0.3s ease;
        }
        
        .gallery-item:hover .gallery-overlay {
          opacity: 1;
          transform: translateY(0);
        }
        
        .gallery-zoom-icon {
          position: absolute;
          top: 20px;
          right: 20px;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(201, 187, 160, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          opacity: 0;
          transform: scale(0.8);
          transition: all 0.3s ease;
        }
        
        .gallery-item:hover .gallery-zoom-icon {
          opacity: 1;
          transform: scale(1);
        }
        
        .gallery-item-frame {
          position: relative;
          padding: 12px;
          background: linear-gradient(135deg, rgba(201, 187, 160, 0.08) 0%, rgba(201, 187, 160, 0.03) 100%);
          border: 1px solid rgba(201, 187, 160, 0.2);
          border-radius: 4px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
        }
        
        .gallery-item-frame:hover {
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
          transform: translateY(-2px);
        }
        
        .gallery-item-inner {
          position: relative;
          overflow: hidden;
          border-radius: 2px;
          border: 2px solid rgba(201, 187, 160, 0.15);
          background: #000;
        }
        
        .gallery-item-inner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }
        
        /* Decorative corner accents */
        .gallery-corner {
          position: absolute;
          width: 20px;
          height: 20px;
          border: 2px solid rgba(201, 187, 160, 0.4);
          pointer-events: none;
          z-index: 3;
          transition: all 0.3s ease;
        }
        
        .gallery-corner-tl {
          top: -1px;
          left: -1px;
          border-right: none;
          border-bottom: none;
        }
        
        .gallery-corner-tr {
          top: -1px;
          right: -1px;
          border-left: none;
          border-bottom: none;
        }
        
        .gallery-corner-bl {
          bottom: -1px;
          left: -1px;
          border-right: none;
          border-top: none;
        }
        
        .gallery-corner-br {
          bottom: -1px;
          right: -1px;
          border-left: none;
          border-top: none;
        }
        
        .gallery-item:hover .gallery-corner {
          border-color: rgba(201, 187, 160, 0.8);
          width: 24px;
          height: 24px;
        }
        
        /* Category badge */
        .gallery-category-badge {
          position: absolute;
          top: 16px;
          left: 16px;
          background: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(10px);
          padding: 6px 14px;
          border-radius: 20px;
          border: 1px solid rgba(201, 187, 160, 0.3);
          font-size: 11px;
          letter-spacing: 1px;
          color: #c9bba0;
          font-weight: 500;
          text-transform: uppercase;
          z-index: 2;
          opacity: 0;
          transform: translateY(-10px);
          transition: all 0.3s ease;
        }
        
        .gallery-item:hover .gallery-category-badge {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 768px) {
          .gallery-item {
            height: 280px !important;
          }
          .gallery-item-frame {
            padding: 8px;
            grid-row: span 1 !important;
          }
          .gallery-corner {
            width: 16px;
            height: 16px;
          }
        }
        
        @media (max-width: 480px) {
          .gallery-item-frame {
            padding: 6px;
          }
          .gallery-corner {
            width: 14px;
            height: 14px;
            border-width: 1.5px;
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
        
        /* Responsive: Stack title vertically at 769px and below */
        @media (max-width: 769px) {
          .gallery-title-heading {
            flex-direction: column !important;
          }
        }
      `}</style>

      <div className="animate-fade-in page-content">
        {/* Hero Header */}
        <section style={{
          background: 'linear-gradient(180deg, #000000 0%, #0d0d0d 100%)',
          paddingTop: '140px',
          // paddingBottom: '80px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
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

       
          <div className="container" style={{ position: 'relative', zIndex: 1 , paddingTop:'60px' }}>
            <span className="text-clay form-label" style={{ 
              fontSize: '10px', 
              fontFamily: 'sans-serif', 
              letterSpacing: '5px', 
              fontWeight: 'bold', 
              display: 'inline-block' 
            }}>
              VISUAL STORIES
            </span>
            <img 
              src={decorationImg} 
              alt="Decoration" 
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
            <h1 className="gallery-title-heading" style={{ 
              color: 'white', 
              fontSize: 'clamp(36px, 5vw, 56px)',
              marginBottom: '20px',
              letterSpacing: '2px',
              lineHeight: '1.2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              flexWrap: 'wrap'
            }}>
              <span>The Aurea</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ color: '#c9bba0' }}>Experience</span>
                <img src={pizzaIcon} alt="pizza" style={{ width: '80px',borderRadius:'50px', filter: 'opacity(1)'  }} />
              </span>
            </h1>
            <p style={{ 
              color: 'rgba(255, 255, 255, 0.7)', 
              fontSize: '18px',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: '1.6'
            }}>
              Explore our curated collection of moments, from artisan coffee to cozy ambiance
            </p>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="section" style={{ 
          background: 'linear-gradient(180deg, #0d0d0d 0%, #17110C 100%)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Decorative side patterns */}
          {/* <div style={{
            position: 'absolute',
          top: 0,
          right: 0,
          width: '205px',
          height: '176%',
          backgroundImage: 'url(/images/chalk-food-bg.png)',
          backgroundSize: '860px auto',
          backgroundPosition: 'right center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.8,
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          zIndex: 0,
          }}  */}
          {/* <div style={{
           position: 'absolute',
            // bottom:'0px',
            top:'0px',
            left: 0,
            width: '375px',
            height: '176%',
            backgroundImage: 'url(/images/chalk-food-bg.png)',
            backgroundSize: '860px auto',
            backgroundPosition: 'right center',
            backgroundRepeat: 'no-repeat',
            opacity: 0.8,
            mixBlendMode: 'screen',
            pointerEvents: 'none',
            zIndex: 0,
            transform: 'scaleX(-1)',
          }} /> */}

          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            {/* Section intro */}
            <div style={{
              textAlign: 'center',
              maxWidth: '700px',
              margin: '0 auto 56px',
              padding: '0 20px'
            }}>
              <p style={{
                color: 'rgba(231, 220, 199, 0.7)',
                fontSize: '16px',
                lineHeight: '1.8',
                margin: 0
              }}>
                Each photograph captures a unique moment in the Aurea experience – from the artistry of our baristas to the warmth of our space. Hover to explore the stories behind each image.
              </p>
            </div>

            {/* Enhanced Gallery Grid with Frames */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '32px',
              gridAutoRows: '380px'
            }}>
              {images.map((img, idx) => (
                <div 
                  key={idx} 
                  className="gallery-item-frame"
                  style={{ 
                    // Create varied heights for visual interest
                    gridRow: idx % 7 === 0 ? 'span 2' : 'span 1',
                  }}
                >
                  <div 
                    className="gallery-item gallery-item-inner"
                    style={{ 
                      height: '100%',
                      cursor: 'pointer',
                      position: 'relative'
                    }}
                    onClick={() => setSelectedImage(img)}
                  >
                    {/* Decorative corners */}
                    <div className="gallery-corner gallery-corner-tl" />
                    <div className="gallery-corner gallery-corner-tr" />
                    <div className="gallery-corner gallery-corner-bl" />
                    <div className="gallery-corner gallery-corner-br" />

                    {/* Category Badge */}
                    <div className="gallery-category-badge">
                      Gallery
                    </div>

                    <img 
                      src={img.src} 
                      alt={img.title} 
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover',
                        display: 'block'
                      }} 
                    />
                    
                    {/* Zoom Icon */}
                    <div className="gallery-zoom-icon">
                      <ZoomIn size={20} color="#120d09" />
                    </div>

                    {/* Overlay Info */}
                    <div className="gallery-overlay">
                      <div style={{
                        display: 'inline-block',
                        padding: '4px 12px',
                        background: 'rgba(201, 187, 160, 0.15)',
                        borderRadius: '4px',
                        marginBottom: '10px',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(201, 187, 160, 0.3)'
                      }}>
                        <span style={{
                          color: '#c9bba0',
                          fontSize: '11px',
                          letterSpacing: '1px',
                          fontWeight: '600',
                          textTransform: 'uppercase'
                        }}>
                          Featured
                        </span>
                      </div>
                      <h3 style={{ 
                        color: 'white', 
                        fontSize: '20px', 
                        margin: '0 0 8px 0',
                        fontWeight: '500',
                        letterSpacing: '0.5px'
                      }}>
                        {img.title}
                      </h3>
                      <p style={{
                        color: 'rgba(255, 255, 255, 0.8)',
                        fontSize: '14px',
                        margin: 0,
                        lineHeight: '1.5'
                      }}>
                        {img.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Instagram-Style CTA */}
        <section style={{ 
          background: 'linear-gradient(180deg, #0d0d0d 0%, #000000 100%)',
          borderTop: '1px solid rgba(201, 187, 160, 0.2)',
          position: 'relative',
          textAlign: 'center',
          paddingTop: '60px',
          paddingBottom: '80px'
        }}>
         <div className='food-img2' style={{
           position: 'absolute',
            // bottom:'0px',
            left: 0,
            height: '122%',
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
          {/* Decorative background */}
           <div className='food-img' style={{
             position: 'absolute',
             top: 0,
             opacity: 0.6,
          right: 0,
          width: '205px',
          height: '122%',
          backgroundImage: 'url(/images/chalk-food-bg.png)',
          backgroundSize: '860px auto',
          backgroundPosition: 'right center',
          backgroundRepeat: 'no-repeat',
          
          mixBlendMode: 'screen',
          pointerEvents: 'none',
          zIndex: 0,
          }} />

          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ maxWidth: '700px', margin: '0 auto' }}>
              <span className="text-clay form-label" style={{ 
                fontSize: '10px', 
                fontFamily: 'sans-serif', 
                letterSpacing: '5px', 
                fontWeight: 'bold', 
                display: 'inline-block' 
              }}>
                SHARE YOUR MOMENT
              </span>
              <img 
                src={decorationImg} 
                alt="Decoration" 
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
              <h2 style={{ 
                color: 'white', 
                fontSize: 'clamp(32px, 4vw, 48px)',
                marginBottom: '20px',
                letterSpacing: '1px'
              }}>
                Tag us on <span style={{ color: '#c9bba0' }}>Instagram</span>
              </h2>
              <p style={{ 
                color: 'rgba(255, 255, 255, 0.7)', 
                fontSize: '18px',
                marginBottom: '32px',
                lineHeight: '1.6'
              }}>
                Share your Aurea moments with <span style={{ color: '#c9bba0', fontWeight: '500' }}>#AureaCafe</span> and 
                <span style={{ color: '#c9bba0', fontWeight: '500' }}> @aurea.cafe</span> for a chance to be featured in our gallery
              </p>
              
              {/* Instagram-style photo grid preview */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '8px',
                marginTop: '48px',
                marginBottom: '32px'
              }}>
                {images.slice(0, 4).map((img, idx) => (
                  <div key={idx} style={{
                    aspectRatio: '1',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    border: '2px solid rgba(201, 187, 160, 0.2)'
                  }}>
                    <img src={img.src} alt="" style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }} />
                  </div>
                ))}
              </div>

              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginTop: '16px',
                  
                backgroundColor: 'rgba(18, 13, 9, 0.3)',
            backdropFilter: 'blur(5px)',
                }}
              >
                <Camera size={18} />
                Follow @aurea.cafe
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="animate-fade-bg"
          style={{
            position: 'fixed', 
            inset: 0, 
            zIndex: 100, 
            background: 'rgba(0, 0, 0, 0.95)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            padding: '40px',
            backdropFilter: 'blur(10px)'
          }}
          onClick={() => setSelectedImage(null)}
        >
          {/* Close Button */}
          <button 
            style={{ 
              position: 'absolute', 
              top: '40px', 
              right: '40px', 
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: 'rgba(201, 187, 160, 0.1)', 
              border: '1px solid rgba(201, 187, 160, 0.3)',
              color: '#c9bba0', 
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(201, 187, 160, 0.2)';
              e.target.style.borderColor = '#c9bba0';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(201, 187, 160, 0.1)';
              e.target.style.borderColor = 'rgba(201, 187, 160, 0.3)';
            }}
            onClick={() => setSelectedImage(null)}
          >
            <X size={24} />
          </button>

          {/* Image with Title */}
          <div 
            style={{ 
              maxWidth: '90%', 
              maxHeight: '90vh',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={selectedImage.src} 
              alt={selectedImage.title} 
              className="animate-scale-up"
              style={{ 
                maxWidth: '100%', 
                maxHeight: 'calc(90vh - 80px)', 
                objectFit: 'contain', 
                borderRadius: '8px',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)'
              }} 
            />
            <p style={{
              color: '#c9bba0',
              fontSize: '18px',
              marginTop: '24px',
              fontWeight: '500',
              letterSpacing: '0.5px'
            }}>
              {selectedImage.title}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;
