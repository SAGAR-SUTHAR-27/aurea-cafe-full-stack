import { useState, useEffect, useMemo } from 'react';
import { Heart, Search, X, LayoutGrid, List, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiUrl } from '../utils/api';
import '../styles/menu-page.css';
import decorationImg from '../assets/decoration-cropped.png';
import latteImg from '../assets/aurea-bg-latte.png';

// Fallback images matching the Home page menu section per category
const CATEGORY_FALLBACK_IMAGES = {
  'signature-coffee': '/images/element-447251416-1789746785994.jpg.jpeg',
  'classic-beverages': '/images/01a0de41-9346-7afb-9a47-ace204c92a96.webp',
  'breakfast': '/images/01a0ecbb-6761-7d5c-852e-518cfc8726f6.webp',
  'lunch': '/images/779c6cd2-6808-4ce9-b86d-b91f402b5ccf.webp',
  'desserts': '/images/50e0b1b6-f778-4062-8210-8428eab4465f.webp',
  'pastries': '/images/acc72074-f795-447b-b3b4-9527ecbcadc7.webp',
};
const DEFAULT_FALLBACK_IMAGE = '/images/element-447251416-1789746785994.jpg.jpeg';

const CATEGORY_DESCRIPTIONS = {
  'signature-coffee': 'Single-origin beans ethically sourced and masterfully roasted in-house.',
  'classic-beverages': 'Handcrafted traditional brews and comforting specialty drinks.',
  'breakfast': 'Fresh morning creations made with organic, farm-fresh ingredients.',
  'lunch': 'Artful culinary plates designed to nourish and delight your palate.',
  'desserts': 'Decadent confections crafted with artisanal precision.',
  'pastries': 'Oven-fresh daily pastries with delicate flaky layers and golden butter crusts.',
};

const Menu = () => {
  const [categories, setCategories] = useState([]);
  const [activeCategorySlug, setActiveCategorySlug] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [loading, setLoading] = useState(true);
  const { user, token } = useAuth();

  const fetchMenu = async () => {
    try {
      const res = await fetch(apiUrl('/api/menu'));
      const data = await res.json();
      setCategories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch menu:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const toggleLike = async (menuItemId) => {
    if (!user) {
      alert('Please login to save your favorite dishes.');
      return;
    }

    try {
      const res = await fetch(apiUrl(`/api/menu/${menuItemId}/like`), {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        const updatedCategories = categories.map(cat => ({
          ...cat,
          menuItems: (cat.menuItems || []).map(item => {
            if (item.id === menuItemId) {
              const itemLikes = item.likes || [];
              const hasLiked = itemLikes.some(l => l.userId === user.id);
              return {
                ...item,
                likes: hasLiked
                  ? itemLikes.filter(l => l.userId !== user.id)
                  : [...itemLikes, { userId: user.id }]
              };
            }
            return item;
          })
        }));
        setCategories(updatedCategories);
      }
    } catch (error) {
      console.error('Failed to toggle like:', error);
    }
  };

  // Flatten all items with category info for unified search & filtering
  const allItems = useMemo(() => {
    const list = [];
    categories.forEach(cat => {
      (cat.menuItems || []).forEach(item => {
        list.push({
          ...item,
          categoryName: cat.name,
          categorySlug: cat.slug,
          displayImage: item.image || CATEGORY_FALLBACK_IMAGES[cat.slug] || DEFAULT_FALLBACK_IMAGE
        });
      });
    });
    return list;
  }, [categories]);

  // Filtered items based on active category & search query
  const filteredItems = useMemo(() => {
    return allItems.filter(item => {
      const matchesCategory = activeCategorySlug === 'all' || item.categorySlug === activeCategorySlug;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = !query || 
        item.name.toLowerCase().includes(query) ||
        (item.description && item.description.toLowerCase().includes(query)) ||
        item.categoryName.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [allItems, activeCategorySlug, searchQuery]);

  const activeCategoryObj = categories.find(c => c.slug === activeCategorySlug);

  return (
    <div className="animate-fade-in" style={{ background: 'var(--walnut-deep)' }}>
      {/* ── Cinematic Hero Header ── */}
      <section className="menu-page-hero">
        {/* Latte background image */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url(${latteImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.15,
          pointerEvents: 'none',
        }} />

        {/* Gradient overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(13,13,13,0.9) 100%)',
          pointerEvents: 'none',
        }} />

        {/* Decorative bokeh circles */}
        <div className="bokeh-circle" style={{
          position: 'absolute',
          top: '15%',
          left: '10%',
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,187,160,0.15) 0%, transparent 70%)',
          filter: 'blur(30px)',
          pointerEvents: 'none',
          animation: 'bokehFloat1 6s ease-in-out infinite',
        }} />
        <div className="bokeh-circle" style={{
          position: 'absolute',
          top: '25%',
          right: '15%',
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(193,89,47,0.12) 0%, transparent 70%)',
          filter: 'blur(25px)',
          pointerEvents: 'none',
          animation: 'bokehFloat2 8s ease-in-out infinite 1s',
        }} />
        <div className="bokeh-circle" style={{
          position: 'absolute',
          bottom: '20%',
          left: '20%',
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,187,160,0.1) 0%, transparent 70%)',
          filter: 'blur(35px)',
          pointerEvents: 'none',
          animation: 'bokehFloat3 7s ease-in-out infinite 2s',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '60px' }}>
          <span className="text-clay form-label" style={{ 
            fontSize: '10px', 
            fontFamily: 'sans-serif', 
            letterSpacing: '5px', 
            fontWeight: 'bold', 
            display: 'inline-block' 
          }}>
            OUR SELECTION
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

          <h1 className="menu-hero-title" style={{
            fontSize: 'clamp(36px, 5vw, 56px)',
            marginBottom: '20px',
            letterSpacing: '2px',
            lineHeight: '1.2'
          }}>
            The Aurea <span>Menu</span>
          </h1>

          <p className="menu-hero-subtitle" style={{
            fontSize: '18px',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: '1.6',
            padding: '0 20px'
          }}>
            Immerse yourself in artisanal coffee, seasonal breakfast platters, and handcrafted dishes prepared fresh daily.
          </p>

          {/* Interactive Live Search Bar */}
          <div className="menu-search-wrapper">
            <div className="menu-search-box">
              <Search size={18} color="rgba(201, 187, 160, 0.6)" style={{ flexShrink: 0 }} />
              <input
                type="text"
                placeholder="Search coffee, breakfast, pastries, dessert..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="menu-search-input"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="menu-search-clear"
                  title="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Sticky Category Navigation Bar + View Switcher ── */}
      <div className="menu-nav-sticky-container">
        <div className="container">
          <div className="menu-nav-inner">
            {/* Category Pills */}
            <div className="menu-pill-list">
              <button
                className={`menu-category-pill ${activeCategorySlug === 'all' ? 'active' : ''}`}
                onClick={() => setActiveCategorySlug('all')}
              >
                <span>All Items</span>
              </button>

              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`menu-category-pill ${activeCategorySlug === cat.slug ? 'active' : ''}`}
                  onClick={() => setActiveCategorySlug(cat.slug)}
                >
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>

            {/* View Mode Toggle (Grid vs List) */}
            <div className="menu-view-toggle">
              <button
                className={`menu-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="Grid View"
              >
                <LayoutGrid size={16} />
              </button>
              <button
                className={`menu-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                title="List View"
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Menu Section ── */}
      <section className="menu-main-section">
        <div className="container">
          {/* Section Heading & Result Stats */}
          <div className="menu-section-header">
            <div className="menu-section-title-wrap">
              <h2>
                {activeCategorySlug === 'all' 
                  ? (searchQuery ? `Search Results for "${searchQuery}"` : 'All Creations')
                  : activeCategoryObj?.name || 'Category'}
              </h2>
              <p>
                {activeCategorySlug !== 'all' && CATEGORY_DESCRIPTIONS[activeCategorySlug]
                  ? CATEGORY_DESCRIPTIONS[activeCategorySlug]
                  : `Explore ${filteredItems.length} handcrafted items designed to elevate your cafe experience.`}
              </p>
            </div>
            <div className="menu-section-stat">
              {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
            </div>
          </div>

          {/* Loading Indicator */}
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}>
              <div className="spinner" />
            </div>
          ) : filteredItems.length === 0 ? (
            /* Empty State */
            <div className="menu-empty-state">
              <h3 className="menu-empty-title">No culinary items match your search</h3>
              <p className="menu-empty-desc">
                Try searching for something else or browse another category.
              </p>
              {(searchQuery || activeCategorySlug !== 'all') && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategorySlug('all');
                  }}
                  className="btn btn-secondary"
                >
                  View Complete Menu
                </button>
              )}
            </div>
          ) : viewMode === 'grid' ? (
            /* ═════════════════════════════════════════════════
               MODE 1: LUXURY VISUAL CARD GRID
               ═════════════════════════════════════════════════ */
            <div className="menu-card-grid">
              {filteredItems.map((item) => {
                const itemLikes = item.likes || [];
                const hasLiked = user && itemLikes.some((l) => l.userId === user.id);

                return (
                  <div key={item.id} className="menu-card-item">
                    {/* Visual Photo Header */}
                    <div className="menu-card-image-wrapper">
                      <img
                        src={item.displayImage}
                        alt={item.name}
                        className="menu-card-image"
                        loading="lazy"
                        onError={(e) => {
                          e.target.src = CATEGORY_FALLBACK_IMAGES[item.categorySlug] || DEFAULT_FALLBACK_IMAGE;
                        }}
                      />
                      <div className="menu-card-gradient" />

                      {/* Featured Badge */}
                      {item.featured && (
                        <div className="menu-card-badge-featured">
                          <Sparkles size={11} style={{ display: 'inline', marginRight: '4px', verticalAlign: '-1px' }} />
                          Chef's Pick
                        </div>
                      )}

                      {/* Like Heart Button */}
                      <button
                        className={`menu-card-like-btn ${hasLiked ? 'liked' : ''}`}
                        onClick={() => toggleLike(item.id)}
                        title={hasLiked ? 'Unlike' : 'Favorite'}
                      >
                        <Heart size={16} fill={hasLiked ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    {/* Card Body */}
                    <div className="menu-card-body">
                      <div className="menu-card-top-info">
                        <h3 className="menu-card-title">{item.name}</h3>
                        <span className="menu-card-price">${Number(item.price || 0).toFixed(2)}</span>
                      </div>

                      <p className="menu-card-desc">
                        {item.description || 'Prepared fresh with premium ingredients and artisan dedication.'}
                      </p>

                      <div className="menu-card-footer">
                        <span className="menu-card-category-tag">{item.categoryName}</span>
                        <div className="menu-card-likes-count">
                          <Heart size={12} fill="currentColor" color="var(--clay)" />
                          <span>{itemLikes.length}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* ═════════════════════════════════════════════════
               MODE 2: SLEEK EDITORIAL RESTAURANT LIST
               ═════════════════════════════════════════════════ */
            <div className="menu-editorial-list">
              {filteredItems.map((item) => {
                const itemLikes = item.likes || [];
                const hasLiked = user && itemLikes.some((l) => l.userId === user.id);

                return (
                  <div key={item.id} className="menu-editorial-row">
                    <img
                      src={item.displayImage}
                      alt={item.name}
                      className="menu-editorial-thumb"
                      loading="lazy"
                      onError={(e) => {
                        e.target.src = CATEGORY_FALLBACK_IMAGES[item.categorySlug] || DEFAULT_FALLBACK_IMAGE;
                      }}
                    />

                    <div className="menu-editorial-info">
                      <h3 className="menu-editorial-title">{item.name}</h3>
                      <p className="menu-editorial-desc">
                        {item.description || 'Prepared fresh with premium ingredients.'}
                      </p>
                    </div>

                    <div className="menu-editorial-actions">
                      <span className="menu-editorial-price">
                        ${Number(item.price || 0).toFixed(2)}
                      </span>

                      <button
                        className={`menu-like-btn ${hasLiked ? 'liked' : ''}`}
                        onClick={() => toggleLike(item.id)}
                        title={hasLiked ? 'Unlike' : 'Favorite'}
                      >
                        <Heart size={16} fill={hasLiked ? 'currentColor' : 'none'} />
                        <span className="menu-like-count">{itemLikes.length}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Menu;
