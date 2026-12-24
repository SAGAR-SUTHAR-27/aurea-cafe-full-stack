import { useAuth } from '../context/AuthContext';
import { apiUrl } from '../utils/api';
import { User, Heart, Star, Settings, LogOut, Coffee, Mail, Shield, TrendingUp, Award, Clock, ExternalLink, Camera, Lock, Eye, EyeOff } from 'lucide-react';
import { useState, useEffect } from 'react';
import decorationImg from '../assets/decoration-cropped.png';
import latteImg from '../assets/aurea-bg-latte.png';
import '../styles/dashboard.css';

const Dashboard = () => {
  const { user, logout, token, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [favorites, setFavorites] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Fetch data on mount for stats
  useEffect(() => {
    if (user) {
      fetchFavorites();
      fetchReviews();
    }
  }, [user]);
  
  // Settings state
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    avatar: user?.avatar || null
  });
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  // Password change state
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [closingPasswordForm, setClosingPasswordForm] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [changingPassword, setChangingPassword] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Privacy settings state
  const [showPrivacyForm, setShowPrivacyForm] = useState(false);
  const [closingPrivacyForm, setClosingPrivacyForm] = useState(false);
  const [privacySettings, setPrivacySettings] = useState({
    publicProfile: true,
    publicReviews: true,
    marketingEmails: false
  });
  const [showAccountPassword, setShowAccountPassword] = useState(false);
  const [accountPassword, setAccountPassword] = useState('••••••••••');

  // Fetch user's liked items
  useEffect(() => {
    if (activeTab === 'favorites' && user) {
      fetchFavorites();
    }
  }, [activeTab, user]);

  // Fetch user's reviews
  useEffect(() => {
    if (activeTab === 'reviews' && user) {
      fetchReviews();
    }
  }, [activeTab, user]);

  const fetchFavorites = async () => {
    setLoading(true);
    try {
      const res = await fetch(apiUrl('/api/menu'));
      const categories = await res.json();
      
      // Flatten all menu items and filter for liked items
      const allItems = [];
      categories.forEach(cat => {
        (cat.menuItems || []).forEach(item => {
          if (item.likes && item.likes.some(like => like.userId === user.id)) {
            allItems.push({
              ...item,
              categoryName: cat.name
            });
          }
        });
      });
      
      setFavorites(allItems);
    } catch (error) {
      console.error('Failed to fetch favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    setLoading(true);
    try {
      // This would be replaced with actual API endpoint for user reviews
      // For now, return empty array
      setReviews([]);
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = async (menuItemId) => {
    try {
      const res = await fetch(apiUrl(`/api/menu/${menuItemId}/like`), {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (res.ok) {
        // Remove from local state
        setFavorites(favorites.filter(item => item.id !== menuItemId));
      }
    } catch (error) {
      console.error('Failed to remove favorite:', error);
    }
  };

  // Handle profile photo upload
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileData({ ...profileData, avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  // Save profile changes
  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      const res = await fetch(apiUrl('/api/auth/profile'), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(profileData)
      });

      if (!res.ok) {
        throw new Error('Failed to update profile');
      }

      const updatedUser = await res.json();
      
      // Update the user context with new data
      updateUser(updatedUser);
      
      setIsEditing(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Failed to update profile:', error);
      alert('Failed to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // Handle password change
  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match!');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      alert('Password must be at least 6 characters long');
      return;
    }

    setChangingPassword(true);
    try {
      const res = await fetch(apiUrl('/api/auth/change-password'), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword
        })
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to change password');
      }

      alert('Password changed successfully!');
      setShowPasswordForm(false);
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      // Refresh password display
      fetchAccountPassword();
    } catch (error) {
      console.error('Failed to change password:', error);
      alert(error.message);
    } finally {
      setChangingPassword(false);
    }
  };

  // Fetch account password
  const fetchAccountPassword = async () => {
    try {
      const res = await fetch(apiUrl('/api/auth/password'), {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (res.ok) {
        const data = await res.json();
        setAccountPassword(data.password);
      }
    } catch (error) {
      console.error('Failed to fetch password:', error);
    }
  };

  // Fetch password when privacy form is opened
  useEffect(() => {
    if (showPrivacyForm && token) {
      fetchAccountPassword();
    }
  }, [showPrivacyForm, token]);

  if (!user) return null;

  return (
    <div className="dashboard animate-fade-in">
      {/* Hero Section */}
      <section className="dashboard-hero">
        <div className="dashboard-hero-bg" style={{ backgroundImage: `url(${latteImg})` }} />
        <div className="dashboard-hero-overlay" />
        
        {/* Bokeh decorations */}
        <div className="dashboard-bokeh dashboard-bokeh-1" />
        <div className="dashboard-bokeh dashboard-bokeh-2" />

        <div className="container" style={{ position: 'relative', zIndex: 2, marginTop:'80px' }}>
          <span style={{
            fontSize: '10px',
            fontFamily: 'sans-serif',
            letterSpacing: '5px',
            fontWeight: 'bold',
            display: 'inline-block',
            color: '#c9bba0',
            marginBottom: '20px'
          }}>
            MY ACCOUNT
          </span>

          <img 
            src={decorationImg} 
            alt="Decoration" 
            style={{ 
              marginBottom: '24px', 
              width: '100px', 
              height: 'auto',
              display: 'block',
              marginLeft: 'auto',
              marginRight: 'auto'
            }} 
          />

          <h1 style={{
            fontSize: 'clamp(32px, 4vw, 48px)',
            fontWeight: '300',
            color: '#ffffff',
            marginBottom: '12px',
            letterSpacing: '1px',
            fontFamily: 'var(--font-primary)'
          }}>
            Welcome, <span style={{ color: '#c9bba0' }}>{user.name.split(' ')[0]}</span>
          </h1>
          
          <p style={{
            color: 'rgba(231, 220, 199, 0.7)',
            fontSize: '16px',
            maxWidth: '500px',
            margin: '0 auto 24px',
            lineHeight: '1.6'
          }}>
            Manage your profile, favorites, and preferences
          </p>

          {user.role === 'ADMIN' && (
            <a 
              href="/admin" 
              className="dashboard-admin-btn"
            >
              <Shield size={18} />
              Admin Dashboard
            </a>
          )}
        </div>
      </section>

      {/* Main Content */}
      <div className="dashboard-container">
        <div className="dashboard-grid">
          
          {/* Sidebar */}
          <aside className="dashboard-sidebar">
            <div className="dashboard-sidebar-card">
              {/* User Info */}
              <div className="dashboard-user-info">
                <div className="dashboard-avatar">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                  ) : (
                    user.name.charAt(0).toUpperCase()
                  )}
                </div>
                <h3 className="dashboard-user-name">{user.name}</h3>
                <p className="dashboard-user-email">{user.email}</p>
              </div>

              {/* Navigation */}
              <nav className="dashboard-nav">
                <button 
                  onClick={() => setActiveTab('profile')}
                  className={`dashboard-nav-btn ${activeTab === 'profile' ? 'active' : ''}`}
                >
                  <User size={20} />
                  <span>Profile</span>
                </button>

                <button 
                  onClick={() => setActiveTab('favorites')}
                  className={`dashboard-nav-btn ${activeTab === 'favorites' ? 'active' : ''}`}
                >
                  <Heart size={20} />
                  <span>Favorites</span>
                </button>

                <button 
                  onClick={() => setActiveTab('reviews')}
                  className={`dashboard-nav-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                >
                  <Star size={20} />
                  <span>Reviews</span>
                </button>

                <button 
                  onClick={() => setActiveTab('activity')}
                  className={`dashboard-nav-btn ${activeTab === 'activity' ? 'active' : ''}`}
                >
                  <Clock size={20} />
                  <span>Activity</span>
                </button>

                <button 
                  onClick={() => setActiveTab('settings')}
                  className={`dashboard-nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
                >
                  <Settings size={20} />
                  <span>Settings</span>
                </button>

                <div className="dashboard-nav-divider" />

                <button 
                  onClick={logout}
                  className="dashboard-nav-btn dashboard-logout-btn"
                >
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="dashboard-content">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="dashboard-card" style={{ animation: 'fadeIn 0.4s ease-out' }}>
                <img 
                  src="/images/retro-corner.png" 
                  alt="" 
                  className="dashboard-corner dashboard-corner-tl"
                />

                <div className="dashboard-card-header">
                  <Coffee size={26} color="#c9bba0" />
                  <h2 className="dashboard-card-title">Profile Information</h2>
                </div>

                {/* Stats Cards */}
                <div className="dashboard-stats-grid">
                  <div className="dashboard-stat-card">
                    <div className="dashboard-stat-number">{favorites.length}</div>
                    <div className="dashboard-stat-label">Favorites</div>
                  </div>
                  <div className="dashboard-stat-card">
                    <div className="dashboard-stat-number">{reviews.length}</div>
                    <div className="dashboard-stat-label">Reviews</div>
                  </div>
                  <div className="dashboard-stat-card">
                    <div className="dashboard-stat-number">0</div>
                    <div className="dashboard-stat-label">Visits</div>
                  </div>
                </div>

                {/* Profile Info */}
                <div className="dashboard-info-grid">
                  <div className="dashboard-info-card">
                    <div className="dashboard-info-icon">
                      <User size={26} color="#c9bba0" />
                    </div>
                    <div className="dashboard-info-content">
                      <span className="dashboard-info-label">Full Name</span>
                      <p className="dashboard-info-value">{user.name}</p>
                    </div>
                  </div>

                  <div className="dashboard-info-card">
                    <div className="dashboard-info-icon">
                      <Mail size={26} color="#c9bba0" />
                    </div>
                    <div className="dashboard-info-content">
                      <span className="dashboard-info-label">Email Address</span>
                      <p className="dashboard-info-value">{user.email}</p>
                    </div>
                  </div>

                  <div className="dashboard-info-card">
                    <div className="dashboard-info-icon">
                      <Shield size={26} color="#c9bba0" />
                    </div>
                    <div className="dashboard-info-content">
                      <span className="dashboard-info-label">Account Role</span>
                      <div>
                        <span className={`dashboard-role-badge ${user.role === 'ADMIN' ? 'admin' : ''}`}>
                          {user.role === 'ADMIN' && <Award size={14} />}
                          {user.role}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="dashboard-info-card">
                    <div className="dashboard-info-icon">
                      <Clock size={26} color="#c9bba0" />
                    </div>
                    <div className="dashboard-info-content">
                      <span className="dashboard-info-label">Member Since</span>
                      <p className="dashboard-info-value">
                        {new Date().toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Favorites Tab */}
            {activeTab === 'favorites' && (
              <div className="dashboard-card" style={{ animation: 'fadeIn 0.4s ease-out' }}>
                <div className="dashboard-card-header">
                  <Heart size={26} color="#c9bba0" />
                  <h2 className="dashboard-card-title">My Favorites</h2>
                </div>

                {loading ? (
                  <div className="dashboard-empty">
                    <p className="dashboard-empty-text">Loading favorites...</p>
                  </div>
                ) : favorites.length > 0 ? (
                  <div className="dashboard-favorites-grid" style={{ display: 'grid', gap: '16px' }}>
                    {favorites.map(item => (
                      <div 
                        key={item.id}
                        className="favorite-item"
                        style={{
                          display: 'flex',
                          gap: '16px',
                          padding: '20px',
                          background: 'rgba(0, 0, 0, 0.3)',
                          borderRadius: '12px',
                          border: '1px solid rgba(201, 187, 160, 0.1)',
                          alignItems: 'center'
                        }}
                      >
                        {item.image && (
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="favorite-item-image"
                            style={{
                              width: '80px',
                              height: '80px',
                              borderRadius: '8px',
                              objectFit: 'cover'
                            }}
                          />
                        )}
                        <div className="favorite-item-content" style={{ flex: 1 }}>
                          <h4 className="favorite-item-title" style={{ 
                            color: '#ffffff', 
                            margin: '0 0 6px 0',
                            fontSize: '18px',
                            fontWeight: '500'
                          }}>
                            {item.name}
                          </h4>
                          <p className="favorite-item-category" style={{ 
                            color: 'rgba(231, 220, 199, 0.6)', 
                            margin: '0 0 8px 0',
                            fontSize: '14px'
                          }}>
                            {item.categoryName}
                          </p>
                          <p className="favorite-item-price" style={{ 
                            color: 'var(--color-clay)', 
                            margin: 0,
                            fontSize: '16px',
                            fontWeight: '600'
                          }}>
                            ${item.price.toFixed(2)}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFavorite(item.id)}
                          className="favorite-item-remove"
                          style={{
                            padding: '10px 16px',
                            background: 'transparent',
                            border: '1px solid rgba(255, 107, 107, 0.3)',
                            borderRadius: '8px',
                            color: '#ff6b6b',
                            cursor: 'pointer',
                            fontSize: '14px',
                            fontWeight: '500',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.background = 'rgba(255, 107, 107, 0.1)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                          }}
                        >
                          <Heart size={16} fill="currentColor" />
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="dashboard-empty">
                    <div className="dashboard-empty-icon">
                      <Heart size={56} color="rgba(201, 187, 160, 0.3)" />
                    </div>
                    <p className="dashboard-empty-text">
                      You haven't added any favorites yet. Browse our menu to save your favorite items.
                    </p>
                    <a 
                      href="/menu"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginTop: '20px',
                        padding: '12px 24px',
                        background: 'var(--color-clay)',
                        color: 'var(--color-ink)',
                        textDecoration: 'none',
                        borderRadius: '8px',
                        fontSize: '14px',
                        fontWeight: '600',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = 'var(--color-clay-light)';
                        e.target.style.transform = 'translateY(-2px)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = 'var(--color-clay)';
                        e.target.style.transform = 'translateY(0)';
                      }}
                    >
                      <ExternalLink size={16} />
                      Browse Menu
                    </a>
                  </div>
                )}
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div className="dashboard-card" style={{ animation: 'fadeIn 0.4s ease-out' }}>
                <div className="dashboard-card-header">
                  <Star size={26} color="#c9bba0" />
                  <h2 className="dashboard-card-title">My Reviews</h2>
                </div>

                <div className="dashboard-empty">
                  <div className="dashboard-empty-icon">
                    <Star size={56} color="rgba(201, 187, 160, 0.3)" />
                  </div>
                  <p className="dashboard-empty-text">
                    You haven't written any reviews yet. Share your experience with the community.
                  </p>
                </div>
              </div>
            )}

            {/* Activity Tab */}
            {activeTab === 'activity' && (
              <div className="dashboard-card" style={{ animation: 'fadeIn 0.4s ease-out' }}>
                <div className="dashboard-card-header">
                  <TrendingUp size={26} color="#c9bba0" />
                  <h2 className="dashboard-card-title">Recent Activity</h2>
                </div>

                <div className="dashboard-empty">
                  <div className="dashboard-empty-icon">
                    <Clock size={56} color="rgba(201, 187, 160, 0.3)" />
                  </div>
                  <p className="dashboard-empty-text">
                    No recent activity to display. Your interactions will appear here.
                  </p>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="dashboard-card" style={{ animation: 'fadeIn 0.4s ease-out' }}>
                <div className="dashboard-card-header">
                  <Settings size={26} color="#c9bba0" />
                  <h2 className="dashboard-card-title">Account Settings</h2>
                </div>

                <div style={{ display: 'grid', gap: '24px' }}>
                  {/* Profile Settings Section */}
                  <div style={{
                    padding: '18px',
                    background: 'rgba(0, 0, 0, 0.3)',
                    borderRadius: '12px',
                    border: '1px solid rgba(201, 187, 160, 0.1)'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '24px'
                    }}>
                      <h3 className='tex' style={{
                        color: 'var(--color-clay)',
                        fontWeight: '500',
                        margin: 0,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                      }}>
                        <User size={22} />
                        Profile Settings
                      </h3>
                      
                      {!isEditing && (
                        <button
                          onClick={() => setIsEditing(true)}
                          style={{
                            padding: '8px 16px',
                            background: 'transparent',
                            border: '1px solid var(--color-clay)',
                            borderRadius: '6px',
                            color: 'var(--color-clay)',
                            fontSize: '13px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.background = 'rgba(201, 187, 160, 0.1)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                          }}
                        >
                          Edit Profile
                        </button>
                      )}
                    </div>

                    {/* Profile Photo Upload */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '24px',
                      marginBottom: '28px',
                      paddingBottom: '24px',
                      borderBottom: '1px solid rgba(201, 187, 160, 0.1)'
                    }}>
                      <div style={{
                        width: '100px',
                        height: '100px',
                        borderRadius: '50%',
                        background: profileData.avatar 
                          ? `url(${profileData.avatar}) center/cover` 
                          : 'linear-gradient(135deg, #c9bba0 0%, #d4c5a8 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '40px',
                        fontWeight: '600',
                        color: '#120d09',
                        position: 'relative',
                        overflow: 'hidden',
                        border: '3px solid rgba(201, 187, 160, 0.3)',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
                      }}>
                        {!profileData.avatar && user.name.charAt(0).toUpperCase()}
                        
                        {isEditing && (
                          <label style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'rgba(0, 0, 0, 0.6)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            opacity: 0,
                            transition: 'opacity 0.3s ease'
                          }}
                          onMouseEnter={(e) => e.target.style.opacity = '1'}
                          onMouseLeave={(e) => e.target.style.opacity = '0'}>
                            <Camera size={28} color="#ffffff" />
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handlePhotoUpload}
                              style={{ display: 'none' }}
                            />
                          </label>
                        )}
                      </div>
                      
                      <div>
                        <h4 style={{
                          color: '#ffffff',
                          fontSize: '18px',
                          fontWeight: '500',
                          margin: '0 0 6px 0'
                        }}>
                          Profile Photo
                        </h4>
                        <p style={{
                          color: 'rgba(231, 220, 199, 0.6)',
                          fontSize: '13px',
                          margin: '0 0 12px 0'
                        }}>
                          {isEditing ? 'Click on the avatar to upload a new photo' : 'JPG, PNG or GIF (max 5MB)'}
                        </p>
                        {isEditing && profileData.avatar && (
                          <button
                            onClick={() => setProfileData({ ...profileData, avatar: null })}
                            style={{
                              padding: '6px 12px',
                              background: 'transparent',
                              border: '1px solid rgba(255, 107, 107, 0.3)',
                              borderRadius: '6px',
                              color: '#ff6b6b',
                              fontSize: '12px',
                              cursor: 'pointer',
                              transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.background = 'rgba(255, 107, 107, 0.1)';
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.background = 'transparent';
                            }}
                          >
                            Remove Photo
                          </button>
                        )}
                      </div>
                    </div>

                    <div style={{ display: 'grid', gap: '20px' }}>
                      <div>
                        <label style={{
                          display: 'block',
                          color: 'rgba(231, 220, 199, 0.7)',
                          fontSize: '13px',
                          fontWeight: '600',
                          marginBottom: '8px',
                          letterSpacing: '0.5px'
                        }}>
                          Display Name *
                        </label>
                        <input
                          type="text"
                          value={profileData.name}
                          onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                          disabled={!isEditing}
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            background: isEditing ? 'rgba(0, 0, 0, 0.5)' : 'rgba(0, 0, 0, 0.3)',
                            border: `1px solid ${isEditing ? 'rgba(201, 187, 160, 0.3)' : 'rgba(201, 187, 160, 0.2)'}`,
                            borderRadius: '8px',
                            color: isEditing ? '#ffffff' : 'rgba(231, 220, 199, 0.5)',
                            fontSize: '15px',
                            cursor: isEditing ? 'text' : 'not-allowed',
                            outline: 'none',
                            transition: 'all 0.3s ease'
                          }}
                          onFocus={(e) => {
                            if (isEditing) {
                              e.target.style.borderColor = 'var(--color-clay)';
                            }
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor = 'rgba(201, 187, 160, 0.3)';
                          }}
                        />
                      </div>

                      <div>
                        <label style={{
                          display: 'block',
                          color: 'rgba(231, 220, 199, 0.7)',
                          fontSize: '13px',
                          fontWeight: '600',
                          marginBottom: '8px',
                          letterSpacing: '0.5px'
                        }}>
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={profileData.email}
                          disabled
                          style={{
                            width: '100%',
                            padding: '12px 16px',
                            background: 'rgba(0, 0, 0, 0.3)',
                            border: '1px solid rgba(201, 187, 160, 0.2)',
                            borderRadius: '8px',
                            color: 'rgba(231, 220, 199, 0.5)',
                            fontSize: '15px',
                            cursor: 'not-allowed'
                          }}
                        />
                        <p style={{
                          color: 'rgba(231, 220, 199, 0.4)',
                          fontSize: '12px',
                          marginTop: '6px',
                          marginBottom: 0
                        }}>
                          Contact support to change your email address
                        </p>
                      </div>

                      {isEditing && (
                        <div style={{
                          display: 'flex',
                          gap: '12px',
                          justifyContent: 'flex-end',
                          paddingTop: '12px'
                        }}>
                          <button
                            onClick={() => {
                              setIsEditing(false);
                              setProfileData({
                                name: user.name,
                                email: user.email,
                                avatar: user.avatar || null
                              });
                            }}
                            disabled={saving}
                            style={{
                              padding: '12px 24px',
                              background: 'transparent',
                              border: '1px solid rgba(201, 187, 160, 0.3)',
                              borderRadius: '8px',
                              color: 'rgba(231, 220, 199, 0.7)',
                              fontSize: '14px',
                              fontWeight: '600',
                              cursor: saving ? 'not-allowed' : 'pointer',
                              opacity: saving ? 0.5 : 1,
                              transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                              if (!saving) {
                                e.target.style.background = 'rgba(201, 187, 160, 0.1)';
                                e.target.style.color = 'var(--color-clay)';
                              }
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.background = 'transparent';
                              e.target.style.color = 'rgba(231, 220, 199, 0.7)';
                            }}
                          >
                            Cancel
                          </button>
                          
                          <button
                            onClick={handleSaveProfile}
                            disabled={saving || !profileData.name.trim()}
                            style={{
                              padding: '12px 28px',
                              background: (saving || !profileData.name.trim()) ? 'rgba(201, 187, 160, 0.5)' : 'var(--color-clay)',
                              color: 'var(--color-ink)',
                              border: 'none',
                              borderRadius: '8px',
                              fontSize: '14px',
                              fontWeight: '600',
                              cursor: (saving || !profileData.name.trim()) ? 'not-allowed' : 'pointer',
                              transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                              if (!saving && profileData.name.trim()) {
                                e.target.style.background = 'var(--color-clay-light)';
                                e.target.style.transform = 'translateY(-2px)';
                              }
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.background = (saving || !profileData.name.trim()) ? 'rgba(201, 187, 160, 0.5)' : 'var(--color-clay)';
                              e.target.style.transform = 'translateY(0)';
                            }}
                          >
                            {saving ? 'Saving...' : 'Save Changes'}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Preferences Section */}
                  <div style={{
                    padding: '28px',
                    background: 'rgba(0, 0, 0, 0.3)',
                    borderRadius: '12px',
                    border: '1px solid rgba(201, 187, 160, 0.1)'
                  }}>
                    <h3 style={{
                      color: 'var(--color-clay)',
                      fontSize: '20px',
                      fontWeight: '500',
                      marginBottom: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}>
                      <Coffee size={22} />
                      Preferences
                    </h3>

                    <div style={{ display: 'grid', gap: '16px' }}>
                      <label style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '16px',
                        background: 'rgba(0, 0, 0, 0.2)',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 0, 0, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 0, 0, 0.2)';
                      }}>
                        <div>
                          <div style={{
                            color: '#ffffff',
                            fontSize: '15px',
                            fontWeight: '500',
                            marginBottom: '4px'
                          }}>
                            Email Notifications
                          </div>
                          <div style={{
                            color: 'rgba(231, 220, 199, 0.5)',
                            fontSize: '13px'
                          }}>
                            Receive updates about new menu items and offers
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          defaultChecked
                          style={{
                            width: '20px',
                            height: '20px',
                            cursor: 'pointer'
                          }}
                        />
                      </label>

                      <label style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '16px',
                        background: 'rgba(0, 0, 0, 0.2)',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 0, 0, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 0, 0, 0.2)';
                      }}>
                        <div>
                          <div style={{
                            color: '#ffffff',
                            fontSize: '15px',
                            fontWeight: '500',
                            marginBottom: '4px'
                          }}>
                            Order Updates
                          </div>
                          <div style={{
                            color: 'rgba(231, 220, 199, 0.5)',
                            fontSize: '13px'
                          }}>
                            Get notified about your order status
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          defaultChecked
                          style={{
                            width: '20px',
                            height: '20px',
                            cursor: 'pointer'
                          }}
                        />
                      </label>

                      <label style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '16px',
                        background: 'rgba(0, 0, 0, 0.2)',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 0, 0, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(0, 0, 0, 0.2)';
                      }}>
                        <div>
                          <div style={{
                            color: '#ffffff',
                            fontSize: '15px',
                            fontWeight: '500',
                            marginBottom: '4px'
                          }}>
                            Marketing Emails
                          </div>
                          <div style={{
                            color: 'rgba(231, 220, 199, 0.5)',
                            fontSize: '13px'
                          }}>
                            Receive promotional offers and newsletters
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          style={{
                            width: '20px',
                            height: '20px',
                            cursor: 'pointer'
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Privacy & Security Section */}
                  <div style={{
                    padding: '28px',
                    background: 'rgba(0, 0, 0, 0.3)',
                    borderRadius: '12px',
                    border: '1px solid rgba(201, 187, 160, 0.1)'
                  }}>
                    <h3 style={{
                      color: 'var(--color-clay)',
                      fontSize: '20px',
                      fontWeight: '500',
                      marginBottom: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}>
                      <Shield size={22} />
                      Privacy & Security
                    </h3>

                    <div style={{ display: 'grid', gap: '12px' }}>
                      <button
                        onClick={() => setShowPasswordForm(!showPasswordForm)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '16px',
                          background: showPasswordForm ? 'rgba(201, 187, 160, 0.1)' : 'rgba(0, 0, 0, 0.2)',
                          border: showPasswordForm ? '1px solid rgba(201, 187, 160, 0.3)' : '1px solid rgba(201, 187, 160, 0.1)',
                          borderRadius: '8px',
                          color: '#ffffff',
                          fontSize: '15px',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          fontFamily: 'var(--font-secondary)'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.background = 'rgba(0, 0, 0, 0.4)';
                          e.target.style.borderColor = 'rgba(201, 187, 160, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background = showPasswordForm ? 'rgba(201, 187, 160, 0.1)' : 'rgba(0, 0, 0, 0.2)';
                          e.target.style.borderColor = showPasswordForm ? 'rgba(201, 187, 160, 0.3)' : 'rgba(201, 187, 160, 0.1)';
                        }}
                      >
                        <span>Change Password</span>
                        <span style={{ color: 'var(--color-clay)' }}>{showPasswordForm ? '−' : '→'}</span>
                      </button>

                      {/* Password Change Form */}
                      {showPasswordForm && (
                        <div className={closingPasswordForm ? "dashboard-expandable-form-closing" : "dashboard-expandable-form"} style={{
                          padding: '24px',
                          background: 'rgba(0, 0, 0, 0.3)',
                          borderRadius: '8px',
                          border: '1px solid rgba(201, 187, 160, 0.2)'
                        }}>
                          <div className="dashboard-expandable-form-content" style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px'
                          }}>
                          <div>
                            <label style={{
                              display: 'block',
                              color: 'rgba(231, 220, 199, 0.8)',
                              fontSize: '14px',
                              marginBottom: '8px',
                              fontWeight: '500'
                            }}>
                              Current Password
                            </label>
                            <div style={{ position: 'relative' }}>
                              <input
                                type={showCurrentPassword ? "text" : "password"}
                                value={passwordData.currentPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                                className="dashboard-input"
                                style={{
                                  width: '100%',
                                  padding: '12px 46px 12px 12px',
                                  background: 'rgba(0, 0, 0, 0.3)',
                                  border: '1px solid rgba(201, 187, 160, 0.2)',
                                  borderRadius: '6px',
                                  color: '#ffffff',
                                  fontSize: '15px',
                                  fontFamily: 'var(--font-secondary)'
                                }}
                                placeholder="Enter current password"
                              />
                              <button
                                type="button"
                                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                style={{
                                  position: 'absolute',
                                  right: '12px',
                                  top: '50%',
                                  transform: 'translateY(-50%)',
                                  background: 'none',
                                  border: 'none',
                                  cursor: 'pointer',
                                  padding: '4px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  transition: 'opacity 0.2s ease',
                                  opacity: 0.6
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                                onMouseLeave={(e) => e.currentTarget.style.opacity = '0.6'}
                              >
                                {showCurrentPassword ? (
                                  <EyeOff size={18} color="rgba(201, 187, 160, 0.6)" />
                                ) : (
                                  <Eye size={18} color="rgba(201, 187, 160, 0.6)" />
                                )}
                              </button>
                            </div>
                          </div>

                          <div>
                            <label style={{
                              display: 'block',
                              color: 'rgba(231, 220, 199, 0.8)',
                              fontSize: '14px',
                              marginBottom: '8px',
                              fontWeight: '500'
                            }}>
                              New Password
                            </label>
                            <div style={{ position: 'relative' }}>
                              <input
                                type={showNewPassword ? "text" : "password"}
                                value={passwordData.newPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                className="dashboard-input"
                                style={{
                                  width: '100%',
                                  padding: '12px 46px 12px 12px',
                                  background: 'rgba(0, 0, 0, 0.3)',
                                  border: '1px solid rgba(201, 187, 160, 0.2)',
                                  borderRadius: '6px',
                                  color: '#ffffff',
                                  fontSize: '15px',
                                  fontFamily: 'var(--font-secondary)'
                                }}
                                placeholder="Enter new password (min 6 characters)"
                              />
                              <button
                                type="button"
                                onClick={() => setShowNewPassword(!showNewPassword)}
                                style={{
                                  position: 'absolute',
                                  right: '12px',
                                  top: '50%',
                                  transform: 'translateY(-50%)',
                                  background: 'none',
                                  border: 'none',
                                  cursor: 'pointer',
                                  padding: '4px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  transition: 'opacity 0.2s ease',
                                  opacity: 0.6
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                                onMouseLeave={(e) => e.currentTarget.style.opacity = '0.6'}
                              >
                                {showNewPassword ? (
                                  <EyeOff size={18} color="rgba(201, 187, 160, 0.6)" />
                                ) : (
                                  <Eye size={18} color="rgba(201, 187, 160, 0.6)" />
                                )}
                              </button>
                            </div>
                          </div>

                          <div>
                            <label style={{
                              display: 'block',
                              color: 'rgba(231, 220, 199, 0.8)',
                              fontSize: '14px',
                              marginBottom: '8px',
                              fontWeight: '500'
                            }}>
                              Confirm New Password
                            </label>
                            <div style={{ position: 'relative' }}>
                              <input
                                type={showConfirmPassword ? "text" : "password"}
                                value={passwordData.confirmPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                                className="dashboard-input"
                                style={{
                                  width: '100%',
                                  padding: '12px 46px 12px 12px',
                                  background: 'rgba(0, 0, 0, 0.3)',
                                  border: '1px solid rgba(201, 187, 160, 0.2)',
                                  borderRadius: '6px',
                                  color: '#ffffff',
                                  fontSize: '15px',
                                  fontFamily: 'var(--font-secondary)'
                                }}
                                placeholder="Confirm new password"
                              />
                              <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                style={{
                                  position: 'absolute',
                                  right: '12px',
                                  top: '50%',
                                  transform: 'translateY(-50%)',
                                  background: 'none',
                                  border: 'none',
                                  cursor: 'pointer',
                                  padding: '4px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  transition: 'opacity 0.2s ease',
                                  opacity: 0.6
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                                onMouseLeave={(e) => e.currentTarget.style.opacity = '0.6'}
                              >
                                {showConfirmPassword ? (
                                  <EyeOff size={18} color="rgba(201, 187, 160, 0.6)" />
                                ) : (
                                  <Eye size={18} color="rgba(201, 187, 160, 0.6)" />
                                )}
                              </button>
                            </div>
                          </div>

                          <div style={{
                            display: 'flex',
                            gap: '12px',
                            marginTop: '8px'
                          }}>
                            <button
                              onClick={() => {
                                setClosingPasswordForm(true);
                                setTimeout(() => {
                                  setShowPasswordForm(false);
                                  setClosingPasswordForm(false);
                                  setPasswordData({
                                    currentPassword: '',
                                    newPassword: '',
                                    confirmPassword: ''
                                  });
                                }, 300);
                              }}
                              style={{
                                flex: 1,
                                padding: '10px 20px',
                                background: 'rgba(0, 0, 0, 0.3)',
                                border: '1px solid rgba(201, 187, 160, 0.2)',
                                borderRadius: '6px',
                                color: '#ffffff',
                                fontSize: '14px',
                                cursor: 'pointer',
                                fontFamily: 'var(--font-secondary)',
                                transition: 'all 0.3s ease'
                              }}
                              onMouseEnter={(e) => e.target.style.background = 'rgba(0, 0, 0, 0.5)'}
                              onMouseLeave={(e) => e.target.style.background = 'rgba(0, 0, 0, 0.3)'}
                            >
                              Cancel
                            </button>
                            <button
                              onClick={handleChangePassword}
                              disabled={changingPassword}
                              style={{
                                flex: 1,
                                padding: '10px 20px',
                                background: changingPassword ? 'rgba(231, 212, 178, 0.3)' : 'var(--color-clay)',
                                border: '1px solid rgba(201, 187, 160, 0.2)',
                                borderRadius: '6px',
                                color: 'var(--color-ink)',
                                fontSize: '14px',
            
                                fontWeight: '600',
                                cursor: changingPassword ? 'not-allowed' : 'pointer',
                                fontFamily: 'var(--font-secondary)',
                                transition: 'all 0.3s ease'
                              }}
                              onMouseEnter={(e) => !changingPassword && (e.target.style.background = 'var(--color-clay-light)')}
                              onMouseLeave={(e) => !changingPassword && (e.target.style.background = 'var(--color-clay)')}
                            >
                              {changingPassword ? 'Changing...' : 'Change Password'}
                            </button>
                          </div>
                          </div>
                        </div>
                      )}

                      <button
                        onClick={() => setShowPrivacyForm(!showPrivacyForm)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '16px',
                          background: showPrivacyForm ? 'rgba(201, 187, 160, 0.1)' : 'rgba(0, 0, 0, 0.2)',
                          border: showPrivacyForm ? '1px solid rgba(201, 187, 160, 0.3)' : '1px solid rgba(201, 187, 160, 0.1)',
                          borderRadius: '8px',
                          color: '#ffffff',
                          fontSize: '15px',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          fontFamily: 'var(--font-secondary)'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.background = 'rgba(0, 0, 0, 0.4)';
                          e.target.style.borderColor = 'rgba(201, 187, 160, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background = showPrivacyForm ? 'rgba(201, 187, 160, 0.1)' : 'rgba(0, 0, 0, 0.2)';
                          e.target.style.borderColor = showPrivacyForm ? 'rgba(201, 187, 160, 0.3)' : 'rgba(201, 187, 160, 0.1)';
                        }}
                      >
                        <span>Privacy Settings</span>
                        <span style={{ color: 'var(--color-clay)' }}>{showPrivacyForm ? '−' : '→'}</span>
                      </button>

                      {/* Privacy Settings Form */}
                      {showPrivacyForm && (
                        <div className={closingPrivacyForm ? "dashboard-expandable-form-closing" : "dashboard-expandable-form"} style={{
                          padding: '24px',
                          background: 'rgba(0, 0, 0, 0.3)',
                          borderRadius: '8px',
                          border: '1px solid rgba(201, 187, 160, 0.2)'
                        }}>
                          <div className="dashboard-expandable-form-content" style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px'
                          }}>
                          {/* Public Profile Toggle */}
                          <div className="dashboard-privacy-item" style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '14px',
                            background: 'rgba(0, 0, 0, 0.2)',
                            borderRadius: '6px'
                          }}>
                            <div>
                              <h4 style={{
                                color: '#ffffff',
                                fontSize: '15px',
                                fontWeight: '500',
                                margin: 0
                              }}>
                                Public Profile
                              </h4>
                              <p style={{
                                color: 'rgba(231, 220, 199, 0.6)',
                                fontSize: '12px',
                                margin: '4px 0 0 0'
                              }}>
                                Make your profile visible to other users
                              </p>
                            </div>
                            <label style={{
                              position: 'relative',
                              display: 'inline-block',
                              width: '48px',
                              height: '24px',
                              cursor: 'pointer'
                            }}>
                              <input 
                                type="checkbox" 
                                checked={privacySettings.publicProfile}
                                onChange={(e) => setPrivacySettings({...privacySettings, publicProfile: e.target.checked})}
                                style={{ display: 'none' }} 
                              />
                              <span className="dashboard-toggle-switch" style={{
                                position: 'absolute',
                                inset: 0,
                                background: privacySettings.publicProfile ? 'rgba(201, 187, 160, 0.3)' : 'rgba(201, 187, 160, 0.3)',
                                borderRadius: '24px'
                              }}>
                                <span className="dashboard-toggle-knob" style={{
                                  position: 'absolute',
                                  height: '18px',
                                  width: '18px',
                                  left: privacySettings.publicProfile ? '27px' : '3px',
                                  bottom: '3px',
                                  background: '#ffffff',
                                  borderRadius: '50%'
                                }} />
                              </span>
                            </label>
                          </div>

                          {/* Public Reviews Toggle */}
                          <div className="dashboard-privacy-item" style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '14px',
                            background: 'rgba(0, 0, 0, 0.2)',
                            borderRadius: '6px'
                          }}>
                            <div>
                              <h4 style={{
                                color: '#ffffff',
                                fontSize: '15px',
                                fontWeight: '500',
                                margin: 0
                              }}>
                                Public Reviews
                              </h4>
                              <p style={{
                                color: 'rgba(231, 220, 199, 0.6)',
                                fontSize: '12px',
                                margin: '4px 0 0 0'
                              }}>
                                Display your reviews publicly
                              </p>
                            </div>
                            <label style={{
                              position: 'relative',
                              display: 'inline-block',
                              width: '48px',
                              height: '24px',
                              cursor: 'pointer'
                            }}>
                              <input 
                                type="checkbox" 
                                checked={privacySettings.publicReviews}
                                onChange={(e) => setPrivacySettings({...privacySettings, publicReviews: e.target.checked})}
                                style={{ display: 'none' }} 
                              />
                              <span className="dashboard-toggle-switch" style={{
                                position: 'absolute',
                                inset: 0,
                                background: privacySettings.publicReviews ? 'rgba(201, 187, 160, 0.3)' : 'rgba(201, 187, 160, 0.3)',
                                borderRadius: '24px'
                              }}>
                                <span className="dashboard-toggle-knob" style={{
                                  position: 'absolute',
                                  height: '18px',
                                  width: '18px',
                                  left: privacySettings.publicReviews ? '27px' : '3px',
                                  bottom: '3px',
                                  background: '#ffffff',
                                  borderRadius: '50%'
                                }} />
                              </span>
                            </label>
                          </div>

                          {/* Marketing Emails Toggle */}
                          <div className="dashboard-privacy-item" style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '14px',
                            background: 'rgba(0, 0, 0, 0.2)',
                            borderRadius: '6px'
                          }}>
                            <div>
                              <h4 style={{
                                color: '#ffffff',
                                fontSize: '15px',
                                fontWeight: '500',
                                margin: 0
                              }}>
                                Marketing Emails
                              </h4>
                              <p style={{
                                color: 'rgba(231, 220, 199, 0.6)',
                                fontSize: '12px',
                                margin: '4px 0 0 0'
                              }}>
                                Receive special offers
                              </p>
                            </div>
                            <label style={{
                              position: 'relative',
                              display: 'inline-block',
                              width: '48px',
                              height: '24px',
                              cursor: 'pointer'
                            }}>
                              <input 
                                type="checkbox" 
                                checked={privacySettings.marketingEmails}
                                onChange={(e) => setPrivacySettings({...privacySettings, marketingEmails: e.target.checked})}
                                style={{ display: 'none' }} 
                              />
                              <span className="dashboard-toggle-switch" style={{
                                position: 'absolute',
                                inset: 0,
                                background: privacySettings.marketingEmails ? 'rgba(201, 187, 160, 0.3)' : 'rgba(201, 187, 160, 0.3)',
                                borderRadius: '24px'
                              }}>
                                <span className="dashboard-toggle-knob" style={{
                                  position: 'absolute',
                                  height: '18px',
                                  width: '18px',
                                  left: privacySettings.marketingEmails ? '27px' : '3px',
                                  bottom: '3px',
                                  background: '#ffffff',
                                  borderRadius: '50%'
                                }} />
                              </span>
                            </label>
                          </div>

                          {/* Show Account Password */}
                          <div className="dashboard-privacy-item" style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '14px',
                            background: 'rgba(0, 0, 0, 0.2)',
                            borderRadius: '6px',
                            border: '1px solid rgba(201, 187, 160, 0.15)'
                          }}>
                            <div style={{ flex: 1 }}>
                              <h4 style={{
                                color: '#ffffff',
                                fontSize: '15px',
                                fontWeight: '500',
                                margin: 0,
                                marginBottom: '8px'
                              }}>
                                Account Password
                              </h4>
                              <div style={{
                                position: 'relative',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px'
                              }}>
                                <input
                                  type={showAccountPassword ? "text" : "password"}
                                  value={showAccountPassword ? accountPassword : "••••••••••"}
                                  readOnly
                                  style={{
                                    flex: 1,
                                    padding: '10px 12px',
                                    background: 'rgba(0, 0, 0, 0.3)',
                                    border: '1px solid rgba(201, 187, 160, 0.2)',
                                    borderRadius: '6px',
                                    color: showAccountPassword ? '#c9bba0' : '#ffffff',
                                    fontSize: showAccountPassword ? '12px' : '14px',
                                    fontFamily: 'monospace',
                                    letterSpacing: showAccountPassword ? '0.5px' : '2px',
                                    cursor: 'not-allowed',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap'
                                  }}
                                />
                                <button
                                  type="button"
                                  onClick={() => setShowAccountPassword(!showAccountPassword)}
                                  style={{
                                    padding: '10px 16px',
                                    background: 'rgba(201, 187, 160, 0.1)',
                                    border: '1px solid rgba(201, 187, 160, 0.3)',
                                    borderRadius: '6px',
                                    color: '#c9bba0',
                                    fontSize: '13px',
                                    fontWeight: '500',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    whiteSpace: 'nowrap'
                                  }}
                                  onMouseEnter={(e) => {
                                    e.target.style.background = 'rgba(201, 187, 160, 0.2)';
                                    e.target.style.borderColor = 'rgba(201, 187, 160, 0.5)';
                                  }}
                                  onMouseLeave={(e) => {
                                    e.target.style.background = 'rgba(201, 187, 160, 0.1)';
                                    e.target.style.borderColor = 'rgba(201, 187, 160, 0.3)';
                                  }}
                                >
                                  {showAccountPassword ? (
                                    <>
                                      <EyeOff size={16} />
                                      Hide
                                    </>
                                  ) : (
                                    <>
                                      <Eye size={16} />
                                      Show
                                    </>
                                  )}
                                </button>
                              </div>
                              <p style={{
                                color: 'rgba(231, 220, 199, 0.5)',
                                fontSize: '11px',
                                margin: '8px 0 0 0',
                                fontStyle: 'italic'
                              }}>
                                Note: This displays your hashed password (encrypted). For security, passwords cannot be reversed to plaintext. Use "Change Password" above to update.
                              </p>
                            </div>
                          </div>

                          <button
                            onClick={() => {
                              setClosingPrivacyForm(true);
                              setTimeout(() => {
                                setShowPrivacyForm(false);
                                setClosingPrivacyForm(false);
                              }, 300);
                              alert('Privacy settings saved successfully!');
                            }}
                            style={{
                              width: '100%',
                              padding: '14px 20px',
                              background: '#c9bba0',
                              border: 'none',
                              borderRadius: '8px',
                              color: '#120d09',
                              fontSize: '15px',
                              fontWeight: '600',
                              cursor: 'pointer',
                              fontFamily: 'var(--font-secondary)',
                              transition: 'all 0.3s ease',
                              marginTop: '16px',
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px'
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.background = '#d4c5a8';
                              e.target.style.transform = 'translateY(-1px)';
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.background = '#c9bba0';
                              e.target.style.transform = 'translateY(0)';
                            }}
                          >
                            Save Privacy Settings
                          </button>
                          </div>
                        </div>
                      )}

                      <button
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '16px',
                          background: 'rgba(0, 0, 0, 0.2)',
                          border: '1px solid rgba(255, 107, 107, 0.2)',
                          borderRadius: '8px',
                          color: '#ff6b6b',
                          fontSize: '15px',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          fontFamily: 'var(--font-secondary)'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.background = 'rgba(255, 107, 107, 0.1)';
                          e.target.style.borderColor = 'rgba(255, 107, 107, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background = 'rgba(0, 0, 0, 0.2)';
                          e.target.style.borderColor = 'rgba(255, 107, 107, 0.2)';
                        }}
                        onClick={() => {
                          if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
                            alert('Account deletion feature coming soon');
                          }
                        }}
                      >
                        <span>Delete Account</span>
                        <span>→</span>
                      </button>
                    </div>
                  </div>

                  {/* Save Button */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: '12px',
                    paddingTop: '12px'
                  }}>
                    <button
                      style={{
                        padding: '14px 32px',
                        background: 'var(--color-clay)',
                        color: 'var(--color-ink)',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '14px',
                        fontWeight: '600',
                        letterSpacing: '0.5px',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        fontFamily: 'var(--font-secondary)'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = 'var(--color-clay-light)';
                        e.target.style.transform = 'translateY(-2px)';
                        e.target.style.boxShadow = '0 8px 20px rgba(201, 187, 160, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = 'var(--color-clay)';
                        e.target.style.transform = 'translateY(0)';
                        e.target.style.boxShadow = 'none';
                      }}
                      onClick={() => alert('Settings saved successfully!')}
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

