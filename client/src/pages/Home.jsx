import { Link } from 'react-router-dom';
import { apiUrl } from '../utils/api';
import { ArrowRight, Star } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';
import decorationImg from '../assets/decoration-cropped.png';
import heroImg1 from '../assets/779c6cd2-6808-4ce9-b86d-b91f402b5ccf.webp';
import breakfastImg1 from '../assets/01a0ecbb-6761-7d5c-852e-518cfc8726f6.webp';
import breakfastImg2 from '../assets/19d9a834-d18c-464c-bb5e-4fbd8a58fc45.webp';
import classicBevImg1 from '../assets/01a0de41-9346-7afb-9a47-ace204c92a96.webp';
import classicBevImg2 from '../assets/a3f62d0b-a0b3-44a9-8281-5ed66131e0a5.webp';
import pastryImg1 from '../assets/acc72074-f795-447b-b3b4-9527ecbcadc7.webp';
import pastryImg2 from '../assets/1b4502e6-8857-4599-b747-10697f434f60.webp';
import AboutSection from '../components/AboutSection';

const Home = () => {
  const [featuredItems, setFeaturedItems] = useState([]);
  const [menuCategories, setMenuCategories] = useState([]);
  const [activeMenuCat, setActiveMenuCat] = useState(null);
  const [menuLoading, setMenuLoading] = useState(true);
  const menuItemsRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      image: heroImg1,
      subtitle: 'DELIGHTFUL EXPERIENCE',
      title: (
        <>
          Flavors Inspired by<br /><span style={{ color: 'white' }}>the Seasons</span>
        </>
      ),
    },
    {
      image: '/images/01a0668c-0d85-7cef-97d2-bb3b5f04887c.webp',
      subtitle: 'TRADITIONAL & HYGIENE',
      title: (
        <>
          For the love of<br /><span style={{ color: 'white' }}>delicious food</span>
        </>
      ),
    }
  ];

  useEffect(() => {
    // In a real app, this would fetch from API
    setFeaturedItems([
      { id: 1, name: 'Aurea Reserve Espresso', price: 4.5, image: '/images/element-1097236846-1789747366235.jpg.jpeg', rating: 5 },
      { id: 2, name: 'Vanilla Bean Latte', price: 5.5, image: '/images/element-465769061-1789747292901.jpg.jpeg', rating: 4.8 },
      { id: 3, name: 'Avocado Toast', price: 12.0, image: '/images/element-176070715-1789747302722.jpg.jpeg', rating: 4.9 }
    ]);

    // Fetch menu categories
    const fetchMenu = async () => {
      try {
        const res = await fetch(apiUrl('/api/menu'));
        const data = await res.json();
        setMenuCategories(data);
        if (data.length > 0) {
          setActiveMenuCat(data[0].id);
        }
      } catch (error) {
        console.error('Failed to fetch menu:', error);
      } finally {
        setMenuLoading(false);
      }
    };
    fetchMenu();

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 8000); // Change image every 8 seconds (added 2s delay)

    return () => clearInterval(timer);
  }, []);

  const handleMenuCatSwitch = (catId) => {
    if (catId === activeMenuCat) return;
    // Trigger fade-out / fade-in
    if (menuItemsRef.current) {
      menuItemsRef.current.classList.remove('menu-items-visible');
      menuItemsRef.current.classList.add('menu-items-hidden');
      setTimeout(() => {
        setActiveMenuCat(catId);
        if (menuItemsRef.current) {
          menuItemsRef.current.classList.remove('menu-items-hidden');
          menuItemsRef.current.classList.add('menu-items-visible');
        }
      }, 280);
    } else {
      setActiveMenuCat(catId);
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section
        className="relative overflow-hidden"
        style={{
          height: '100vh',
          marginTop: 0,
          paddingTop: 0,
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        {/* Full-bleed background that extends behind the fixed navbar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}>
          {heroSlides.map((slide, index) => (
            <div
              key={slide.image}
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            >
              <img
                src={slide.image}
                alt={`Hero Slide ${index + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', filter: 'brightness(0.2) saturate(1.7)' }}
              />
            </div>
          ))}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(180deg, rgba(18,13,9,0.2) 0%, rgba(18,13,9,0.05) 45%, var(--walnut-deep) 100%)',
            zIndex: 2
          }} />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <div style={{ marginTop: '100px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <span key={`sub-${currentSlide}`} className="text-clay form-label delay-hero-1 animate-slide-up" style={{ fontSize: '10px', fontFamily: 'sans-serif', letterSpacing: '5px', fontWeight: 'bold', opacity: 0, display: 'inline-block' }}>
              {heroSlides[currentSlide].subtitle}
            </span>
            <img key={`dec-${currentSlide}`} src={decorationImg} alt="Decoration" className="decoration-img delay-hero-2 animate-slide-up" style={{ marginTop: '20px', marginBottom: '40px', width: '120px', height: 'auto', opacity: 0 }} />
            <h1 key={`title-${currentSlide}`} className="delay-hero-3 animate-slide-up" style={{ color: 'white', lineHeight: 1.1, marginBottom: '5px', opacity: 0 }}>
              {heroSlides[currentSlide].title}
            </h1>
            <p key={`tag-${currentSlide}`} className="text-travertine-dim delay-hero-4 animate-slide-up" style={{ color: 'white', marginBottom: '40px', opacity: 0 }}>
              Come with family & feel the joy of mouthwatering food
            </p>
            <div key={`btn-${currentSlide}`} className="flex gap-4 delay-hero-5 animate-slide-up justify-center" style={{ opacity: 0, justifyContent: 'center' }}>
              <Link to="/menu" className="btn btn-primary">
                VIEW OUR MENU
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Top Notch Offerings Section */}
      <section className="section bg-walnut-deep" style={{ borderBottom: '1px solid rgba(231, 220, 199, 0.1)', position: 'relative', overflow: 'hidden' }}>
        {/* Chalk food illustration — right side only */}
        <div className='left-img' style={{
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
        {/* Chalk food illustration — left side (flipped) */}
        <div style={{
          position: 'absolute',
          // top: 0,
                    bottom:'0px',
          left: 0,
          width: '375px',
          height: '560px',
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
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-head" style={{ textAlign: 'center', flexDirection: 'column', alignItems: 'center', marginBottom: '48px' }}>
            <span className="text-clay form-label" style={{ fontSize: '10px', fontFamily: 'sans-serif', letterSpacing: '5px', fontWeight: 'bold', display: 'inline-block' }}>
              WE OFFER TOP NOTCH
            </span>
            <img src={decorationImg} alt="Decoration" className="decoration-img" style={{ marginTop: '16px', marginBottom: '20px', width: '120px', height: 'auto' }} />
            <h2 className="section-title" style={{ fontSize: 'clamp(32px, 4vw, 48px)', marginTop: '0px' }}>
              Crafted To Perfection
            </h2>
            <p className="section-intro" style={{ textAlign: 'center', margin: '16px auto 0', maxWidth: '600px' }}>
              Discover our top-notch specialties prepared fresh daily using artisanal ingredients, authentic recipes, and top quality standards.
            </p>
          </div>

          <div className="grid md-grid-cols-3 grid-cols-3 sm-grid-cols-1 items-start" style={{ gap: '48px', paddingBottom: '40px' }}>
            {/* 1. Breakfast (Upper Side) */}
            <div className="category-card sticky-card-style" style={{ background: 'transparent', border: 'none', boxShadow: 'none', padding: 0, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              {/* Sticky Tape graphic */}
              <div className="sticky-tape" style={{ transform: 'translateX(-50%) rotate(-3deg)' }} />

              <div className="sticky-img-wrapper" style={{ width: '85%', maxWidth: '260px', overflow: 'hidden', position: 'relative', borderRadius: '12px', marginBottom: '20px', boxShadow: '0 16px 36px rgba(0,0,0,0.45)' }}>
                <img
                  src={breakfastImg1}
                  alt="Breakfast"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  className="category-img"
                />
              </div>
              <div style={{ textAlign: 'center', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h3 style={{ fontSize: '22px', color: 'white', marginBottom: '14px' }}>Breakfast</h3>
                <Link to="/menu" className="view-menu-link">
                  VIEW MENU
                </Link>
              </div>
            </div>

            {/* 2. Appetizers (Middle - Down Side / Zig-Zag) */}
            <div className="category-card sticky-card-style zigzag-down" style={{ background: 'transparent', border: 'none', boxShadow: 'none', padding: 0, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              {/* Sticky Tape graphic */}
              <div className="sticky-tape" style={{ transform: 'translateX(-50%) rotate(2.5deg)' }} />

              <div className="sticky-img-wrapper" style={{ height: '350px', width: '85%', maxWidth: '260px', overflow: 'hidden', position: 'relative', borderRadius: '12px', marginBottom: '20px', boxShadow: '0 16px 36px rgba(0,0,0,0.45)' }}>
                <img
                  src={heroImg1}
                  alt="Appetizers"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  className="category-img"
                />
              </div>
              <div style={{ textAlign: 'center', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h3 style={{ fontSize: '22px', color: 'white', marginBottom: '14px' }}>Appetizers</h3>
                <Link to="/menu" className="view-menu-link">
                  VIEW MENU
                </Link>
              </div>
            </div>

            {/* 3. Drinks (Upper Side) */}
            <div className="category-card sticky-card-style" style={{ background: 'transparent', border: 'none', boxShadow: 'none', padding: 0, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              {/* Sticky Tape graphic */}
              <div className="sticky-tape" style={{ transform: 'translateX(-50%) rotate(-2deg)' }} />

              <div className="sticky-img-wrapper" style={{ width: '85%', maxWidth: '260px', overflow: 'hidden', position: 'relative', borderRadius: '12px', marginBottom: '20px', boxShadow: '0 16px 36px rgba(0,0,0,0.45)' }}>
                <img
                  src="/images/element-1275490749-1789746674032.jpg.jpeg"
                  alt="Drinks"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  className="category-img"
                />
              </div>
              <div style={{ textAlign: 'center', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h3 style={{ fontSize: '22px', color: 'white', marginBottom: '14px' }}>Drinks</h3>
                <Link to="/menu" className="view-menu-link">
                  VIEW MENU
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Dish Section */}
      <section className="section special-dish " style={{ overflow: 'hidden', background: 'linear-gradient(180deg, #17110C 0%, #0d0d0dff 100%)' }}>
        <div className="container">
          {/* Section Header */}
          <div className="section-head" style={{ textAlign: 'center', flexDirection: 'column', alignItems: 'center', marginBottom: '56px' }}>
            <span className="text-clay form-label" style={{ fontSize: '10px', fontFamily: 'sans-serif', letterSpacing: '5px', fontWeight: 'bold', display: 'inline-block' }}>
              SPECIAL DISH
            </span>
            <img src={decorationImg} alt="Decoration" className="decoration-img" style={{ marginTop: '16px', marginBottom: '0px', width: '120px', height: 'auto' }} />
          </div>

          {/* Two-Column: Video Left, Info Right */}
          <div style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '40px',
            borderRadius: '12px',
            flexWrap: 'wrap',
            border: '3px solid rgba(231, 220, 199, 0.2)',
            padding: '80px 60px',
          }}>
            {/* Retro Swirl Floral Corner — Top Left */}
            <img
              src="/images/retro-corner.png"
              alt="Retro Corner Top Left"
              style={{
                position: 'absolute',
                top: '0px',
                left: '0px',
                width: '125px',
                height: '125px',
                objectFit: 'contain',
                borderRadius:'12px',
                pointerEvents: 'none',
                zIndex: 2,
              }}
            />

            {/* Retro Swirl Floral Corner — Top Right */}
            <img
              src="/images/retro-corner.png"
              alt="Retro Corner Top Right"
              style={{
                position: 'absolute',
                top: '0px',
                                borderRadius:'12px',

                right: '0px',
                width: '125px',
                height: '125px',
                objectFit: 'contain',
                transform: 'scaleX(-1)',
                pointerEvents: 'none',
                zIndex: 2,
              }}
            />

            {/* Retro Swirl Floral Corner — Bottom Right */}
            <img
              src="/images/retro-corner.png"
              alt="Retro Corner Bottom Right"
              style={{
                position: 'absolute',
                bottom: '0px',
                right: '0px',
                width: '125px',
                                borderRadius:'12px',

                height: '125px',
                objectFit: 'contain',
                transform: 'scale(-1, -1)',
                pointerEvents: 'none',
                zIndex: 2,
              }}
            />

            {/* Retro Swirl Floral Corner — Bottom Left */}
            <img
              src="/images/retro-corner.png"
              alt="Retro Corner Bottom Left"
              style={{
                position: 'absolute',
                bottom: '0px',
                left: '0px',
                                borderRadius:'12px',

                width: '125px',
                height: '125px',
                objectFit: 'contain',
                transform: 'scaleY(-1)',
                pointerEvents: 'none',
                zIndex: 2,
              }}
            />

            {/* LEFT — Video */}
            <div className="special-dish-video-wrapper" style={{
              position: 'relative',
              zIndex: 1,
              borderRadius: '3px',
              border:'2px solid rgba(231, 220, 199, 0.5)',
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
              display: 'inline-flex',
              // height: '470px',
            }}>
              <video
                src="/images/special-dish.mp4"
                autoPlay
                loop
                muted
                playsInline
                style={{
                  height: '500px',
                  width: 'auto',
                  display: 'block',
                  // borderRadius: '20px',
                }}
              />
            </div>

            {/* RIGHT — Product Info */}
            <div style={{
              position: 'relative',
              zIndex: 1,
              maxWidth: '440px',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}>
              {/* Label */}
              <span style={{
                fontSize: '10px',
                fontFamily: 'sans-serif',
                letterSpacing: '5px',
                fontWeight: 'bold',
                color: 'var(--travertine-dim)',
                textTransform: 'uppercase',
              }}>
                Chef's Signature
              </span>

              {/* Dish Name */}
              <h2 style={{
                fontSize: 'clamp(36px, 4vw, 56px)',
                lineHeight: 1.15,
                color:'white',
                  fontfamily: 'var(--font-supporting)',
                // fontFamily:'sans-serif',
                // fontFamily: 'var(--font-display)',
                letterSpacing: '1px',
                margin: 0,
              }}>
                Saffron Lamb<br />
                <span style={{ color: 'white' }}>Slow Roast</span>
              </h2>

              {/* Description */}
              <p style={{
                color: 'white',
                fontSize: '16px',
                lineHeight: 1.75,
                margin: 0,
                maxWidth: '420px',
              }}>
                A time-honoured recipe slow-roasted for 8 hours in our in-house tandoor, kissed with saffron, caramelised onions, and a bouquet of hand-ground spices. Served with warm bread and herb chutney.
              </p>

              {/* Divider */}
              {/* <div style={{ width: '60px', height: '2px', background: 'linear-gradient(90deg, var(--clay), transparent)' }} /> */}

              {/* Price */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
                <span style={{
                  fontSize: '42px',
                  fontWeight: '700',
                  color:'#c9bba0',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-1px',
                }}>
                  $34
                </span>
                <span style={{
                  fontSize: '16px',
                  color: 'rgba(231,220,199,0.5)',
                  fontWeight: '400',
                }}>
                  .00 / serving
                </span>
              </div>

              {/* CTA */}
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '4px' }}>
                <Link to="/menu" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  VIEW ALL MENU
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ MENU SECTION ═══════════ */}
      <section className="section special-dish special-dish2" style={{ overflow: 'hidden',borderBottom:'1px solid rgba(231, 220, 199, 0.1)', background: 'linear-gradient(180deg, #0d0d0d 0%, #17110C 100%)', position: 'relative' }}>
        {/* Chalk food illustration — right side */}
        <div className='left-food' style={{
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
        {/* Chalk food illustration — left side (flipped) */}
        <div className='' style={{
          position: 'absolute',
          // top: 0,
          left: 0,
                   bottom:'0px',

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
          transform: 'scaleX(-1)',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          {/* Section Header */}
          <div className="section-head" style={{ textAlign: 'center', flexDirection: 'column', alignItems: 'center', marginBottom: '48px' }}>
            <span className="text-clay form-label" style={{ fontSize: '10px', fontFamily: 'sans-serif', letterSpacing: '5px', fontWeight: 'bold', display: 'inline-block' }}>
              EXPLORE OUR
            </span>
            <img src={decorationImg} alt="Decoration" className="decoration-img" style={{ marginTop: '16px', marginBottom: '20px', width: '120px', height: 'auto' }} />
            <h2 className="section-title" style={{ fontSize: 'clamp(32px, 4vw, 48px)', marginTop: '0px' }}>
              Our Menu
            </h2>
            <p className="section-intro" style={{ textAlign: 'center', margin: '16px auto 0', maxWidth: '520px' }}>
              A curated selection of dishes and beverages, each prepared with premium ingredients and served with care.
            </p>
          </div>

          {/* Menu Container with ornamental border */}
          <div className="home-menu-container" style={{
            position: 'relative',
            border: '2px solid rgba(231, 220, 199, 0.2)',
            borderRadius: '12px',
            padding: 'clamp(32px, 5vw, 72px) clamp(24px, 4vw, 64px)',
            maxWidth: '900px',
            margin: '0 auto',
            backgroundColor: 'rgba(18, 13, 9, 0.6)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
          }}>
            {/* Ornamental Corners */}
            <img src="/images/retro-corner.png" alt="" style={{ position: 'absolute', top: 0, borderRadius:'12px', left: 0, width: '80px', height: '80px', objectFit: 'contain', pointerEvents: 'none', zIndex: 2 }} />
            <img src="/images/retro-corner.png" alt="" style={{ position: 'absolute', top: 0, borderRadius:'12px', right: 0, width: '80px', height: '80px', objectFit: 'contain', transform: 'scaleX(-1)', pointerEvents: 'none', zIndex: 2 }} />
            <img src="/images/retro-corner.png" alt="" style={{ position: 'absolute', bottom: 0,borderRadius:'12px', right: 0, width: '80px', height: '80px', objectFit: 'contain', transform: 'scale(-1, -1)', pointerEvents: 'none', zIndex: 2 }} />
            <img src="/images/retro-corner.png" alt="" style={{ position: 'absolute', bottom: 0,borderRadius:'12px', left: 0, width: '80px', height: '80px', objectFit: 'contain', transform: 'scaleY(-1)', pointerEvents: 'none', zIndex: 2 }} />

            {/* Category Tabs */}
            {!menuLoading && menuCategories.length > 0 && (
              <div className="home-menu-tabs">
                {menuCategories.map((cat) => (
                  <button
                    key={cat.id}
                    className={`home-menu-tab${activeMenuCat === cat.id ? ' active' : ''}`}
                    onClick={() => handleMenuCatSwitch(cat.id)}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}

            {/* Thin ornamental divider */}
            <div className="home-menu-divider">
              <span className="home-menu-divider-diamond" />
            </div>

            {/* Menu Items — two columns with dotted leaders */}
            {menuLoading ? (
              <div style={{ display: 'flex', justifyContent: 'center', padding: '60px 0' }}>
                <div className="spinner" />
              </div>
            ) : (
              (() => {
                const currentCat = menuCategories.find(c => c.id === activeMenuCat);
                if (!currentCat || !currentCat.menuItems || currentCat.menuItems.length === 0) {
                  return (
                    <p style={{ textAlign: 'center', color: 'var(--travertine-dim)', padding: '40px 0', fontStyle: 'italic' }}>
                      No items available yet.
                    </p>
                  );
                }

                const items = currentCat.menuItems.slice(0, 2); // Limit to 2 items for home page preview
                const mid = Math.ceil(items.length / 2);
                const col1 = items.slice(0, mid);
                const col2 = items.slice(mid);

                // Category-specific featured images
                const categoryImages = {
                  'signature-coffee': [
                    '/images/element-447251416-1789746785994.jpg.jpeg',
                    '/images/element-843209332-1789746801221.jpg.jpeg',
                  ],
                  'classic-beverages': [
                    classicBevImg1,
                    classicBevImg2,
                  ],
                  'breakfast': [
                    breakfastImg1,
                    breakfastImg2,
                  ],
                  'lunch': [
                    heroImg1,
                    '/images/element-465769061-1789747292901.jpg.jpeg',
                  ],
                  'desserts': [
                    '/images/50e0b1b6-f778-4062-8210-8428eab4465f.webp',
                    '/images/88bce957-abfa-488f-ad8d-b4663bb2e023.webp',
                  ],
                  'pastries': [
                    pastryImg1,
                    pastryImg2,
                  ],
                };

                const featuredImgs = categoryImages[currentCat.slug] || null;

                return (
                  <div ref={menuItemsRef} className="menu-items-visible">
                    {/* Featured Images Showcase */}
                    {featuredImgs && (
                      <div className="home-menu-showcase">
                        <div className="home-menu-showcase-img-wrap img-left">
                          <img
                            src={featuredImgs[0]}
                            alt={`${currentCat.name} featured`}
                            className="home-menu-showcase-img"
                          />
                        </div>
                        <div className="home-menu-showcase-img-wrap img-right">
                          <img
                            src={featuredImgs[1]}
                            alt={`${currentCat.name} featured`}
                            className="home-menu-showcase-img"
                          />
                        </div>
                      </div>
                    )}

                    {/* Two-column menu list */}
                    <div className="home-menu-items">
                      {/* Column 1 */}
                      <div className="home-menu-col">
                        {col1.map((item) => (
                          <div key={item.id} className="home-menu-item">
                            <div className="home-menu-item-top">
                              <span className="home-menu-item-name">{item.name}</span>
                              <span className="home-menu-item-dots" />
                              <span className="home-menu-item-price">${Number(item.price || 0).toFixed(2)}</span>
                            </div>
                            {item.description && (
                              <p className="home-menu-item-desc">{item.description}</p>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Vertical divider */}
                      <div className="home-menu-col-divider" />

                      {/* Column 2 */}
                      <div className="home-menu-col">
                        {col2.map((item) => (
                          <div key={item.id} className="home-menu-item">
                            <div className="home-menu-item-top">
                              <span className="home-menu-item-name">{item.name}</span>
                              <span className="home-menu-item-dots" />
                              <span className="home-menu-item-price">${Number(item.price || 0).toFixed(2)}</span>
                            </div>
                            {item.description && (
                              <p className="home-menu-item-desc">{item.description}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })()
            )}

            {/* Thin ornamental divider */}
            <div className="home-menu-divider" style={{ marginTop: '36px' }}>
              <span className="home-menu-divider-diamond" />
            </div>

            {/* CTA */}
            <div style={{ textAlign: 'center', marginTop: '36px' }}>
              <Link to="/menu" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                VIEW FULL MENU
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <AboutSection />
    </div>
  );
};

export default Home;
