import { useState, useEffect } from 'react';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(100);

  useEffect(() => {
    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const done = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      
      setScrollProgress(100 - done * 100);
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <>
      <button
        id="aurea-top"
        type="button"
        aria-label="Scroll to top"
        onClick={scrollToTop}
        className={isVisible ? 'show' : ''}
      >
        <svg viewBox="0 0 56 56" aria-hidden="true">
          <circle className="track" cx="28" cy="28" r="25" />
          <circle 
            className="bar" 
            cx="28" 
            cy="28" 
            r="25" 
            pathLength="100"
            style={{ strokeDashoffset: scrollProgress }}
          />
          <path className="arrow" d="M28 36V21M21 27l7-7 7 7" />
        </svg>
      </button>

      <style>{`
        #aurea-top {
          position: fixed;
          right: 24px;
          bottom: 24px;
          z-index: 999;
          width: 56px;
          height: 56px;
          padding: 0;
          border: 0;
          border-radius: 50%;
          background: #140e0a;
          color: #cbbd9b;
          cursor: pointer;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
          opacity: 0;
          visibility: hidden;
          transform: translateY(12px);
          transition: opacity 0.3s, transform 0.3s, visibility 0.3s, background 0.3s, color 0.3s;
        }

        #aurea-top.show {
          opacity: 1;
          visibility: visible;
          transform: none;
        }

        #aurea-top:hover {
          background: #cbbd9b;
          color: #140e0a;
        }

        #aurea-top:focus-visible {
          outline: 2px solid #fff;
          outline-offset: 3px;
        }

        #aurea-top svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          fill: none;
          stroke: currentColor;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        #aurea-top .track {
          stroke-width: 2;
          opacity: 0.2;
        }

        #aurea-top .bar {
          stroke-width: 3;
          stroke-dasharray: 100;
          stroke-dashoffset: 100;
          transform: rotate(-90deg);
          transform-origin: center;
          transition: stroke-dashoffset 0.1s ease;
        }

        #aurea-top .arrow {
          stroke-width: 2;
        }

        @media (max-width: 600px) {
          #aurea-top {
            width: 44px;
            height: 44px;
            right: 16px;
            bottom: 16px;
          }
        }
      `}</style>
    </>
  );
};

export default ScrollToTop;
