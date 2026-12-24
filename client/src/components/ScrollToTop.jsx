import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Show button and calculate scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      
      setScrollProgress(scrollPercent);
      
      if (scrollTop > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          style={{
            position: 'fixed',
            bottom: '40px',
            right: '40px',
            width: '65px',
            height: '65px',
            borderRadius: '50%',
            background: 'rgba(18, 13, 9, 0.85)',
            border: 'none',
            color: '#c9bba0',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
            transition: 'all 0.3s ease',
            zIndex: 1000,
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            outline: 'none',
            animation: 'fadeIn 0.3s ease-in-out'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(18, 13, 9, 0.95)';
            e.target.style.transform = 'scale(1.05)';
            e.target.style.boxShadow = '0 6px 25px rgba(201, 187, 160, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(18, 13, 9, 0.85)';
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
          }}
          aria-label="Scroll to top"
        >
          <svg
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '65px',
              height: '65px',
              transform: 'rotate(-90deg)',
              pointerEvents: 'none'
            }}
          >
            {/* Background circle */}
            <circle
              cx="32.5"
              cy="32.5"
              r="29"
              fill="none"
              stroke="rgba(201, 187, 160, 0.2)"
              strokeWidth="4"
            />
            {/* Progress circle */}
            <circle
              cx="32.5"
              cy="32.5"
              r="29"
              fill="none"
              stroke="#c9bba0"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 29}`}
              strokeDashoffset={`${2 * Math.PI * 29 * (1 - scrollProgress / 100)}`}
              style={{
                transition: 'stroke-dashoffset 0.1s ease'
              }}
            />
          </svg>
          <ChevronUp size={28} strokeWidth={2.5} style={{ position: 'relative', zIndex: 1 }} />
        </button>
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @media (max-width: 768px) {
          button[aria-label="Scroll to top"] {
            bottom: 25px !important;
            right: 25px !important;
            width: 60px !important;
            height: 60px !important;
          }
          button[aria-label="Scroll to top"] svg {
            width: 60px !important;
            height: 60px !important;
          }
          button[aria-label="Scroll to top"] svg circle {
            cx: 30 !important;
            cy: 30 !important;
            r: 27 !important;
          }
        }
      `}</style>
    </>
  );
};

export default ScrollToTop;
