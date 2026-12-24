import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, Coffee, Eye, EyeOff } from 'lucide-react';
import decorationImg from '../assets/decoration-cropped.png';
import latteImg from '../assets/aurea-bg-latte.png';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="animate-fade-in" style={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #000000 0%, #0d0d0d 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '100px 20px 60px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Image */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url(${latteImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.08,
          pointerEvents: 'none',
        }} />

        {/* Decorative bokeh circles */}
        <div style={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,187,160,0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '15%',
          left: '8%',
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(193,89,47,0.1) 0%, transparent 70%)',
          filter: 'blur(35px)',
          pointerEvents: 'none',
        }} />

        <div style={{ 
          width: '100%', 
          maxWidth: '480px',
          position: 'relative',
          zIndex: 2
        }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '40px', marginTop:'80px'}}>
            {/* <Coffee size={48} color="#c9bba0" style={{ marginBottom: '20px' }} /> */}
            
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
              fontSize: 'clamp(32px, 4vw, 42px)',
              fontWeight: '300',
              color: '#ffffff',
              marginBottom: '12px',
              letterSpacing: '1px'
            }}>
              Join <span style={{ color: '#c9bba0' }}>Aurea</span>
            </h1>
            <p style={{
              color: 'rgba(231, 220, 199, 0.7)',
              fontSize: '15px',
              lineHeight: '1.6'
            }}>
              Create your account and start your coffee journey
            </p>
          </div>

          {/* Register Card */}
          <div style={{
            background: 'rgba(18, 13, 9, 0.6)',
            border: '2px solid rgba(231, 220, 199, 0.15)',
            borderRadius: '16px',
            padding: '40px',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)',
            position: 'relative'
          }}>
            {/* Retro corners */}
            <img 
              src="/images/retro-corner.png" 
              alt="" 
              style={{ 
                position: 'absolute', 
                top: 0, 
                left: 0, 
                width: '70px', 
                height: '70px', 
                objectFit: 'contain',
                pointerEvents: 'none',
                opacity: 0.8
              }} 
            />
            <img 
              src="/images/retro-corner.png" 
              alt="" 
              style={{ 
                position: 'absolute', 
                bottom: 0, 
                right: 0, 
                width: '70px', 
                height: '70px', 
                objectFit: 'contain', 
                transform: 'scale(-1, -1)',
                pointerEvents: 'none',
                opacity: 0.8
              }} 
            />

            <div style={{ position: 'relative', zIndex: 1 }}>
              {error && (
                <div style={{
                  padding: '14px 18px',
                  background: 'rgba(255, 107, 107, 0.1)',
                  border: '1px solid rgba(255, 107, 107, 0.3)',
                  borderRadius: '8px',
                  color: '#ff6b6b',
                  fontSize: '14px',
                  textAlign: 'center',
                  marginBottom: '24px'
                }}>
                  {error}
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{
                    display: 'block',
                    color: '#c9bba0',
                    fontSize: '13px',
                    fontWeight: '600',
                    marginBottom: '8px',
                    letterSpacing: '0.5px'
                  }}>
                    Full Name
                  </label>
                  <div style={{ position: 'relative' }}>
                    <User 
                      size={18} 
                      color="rgba(201, 187, 160, 0.4)" 
                      style={{
                        position: 'absolute',
                        left: '16px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        pointerEvents: 'none'
                      }}
                    />
                    <input 
                      type="text" 
                      value={name}
                      onChange={e => setName(e.target.value)}
                      required
                      placeholder="John Doe"
                      style={{
                        width: '100%',
                        padding: '14px 16px 14px 46px',
                        background: 'rgba(0, 0, 0, 0.3)',
                        border: '1px solid rgba(201, 187, 160, 0.2)',
                        borderRadius: '8px',
                        color: '#ffffff',
                        fontSize: '15px',
                        outline: 'none',
                        transition: 'all 0.3s ease',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#c9bba0';
                        e.target.style.background = 'rgba(0, 0, 0, 0.5)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(201, 187, 160, 0.2)';
                        e.target.style.background = 'rgba(0, 0, 0, 0.3)';
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{
                    display: 'block',
                    color: '#c9bba0',
                    fontSize: '13px',
                    fontWeight: '600',
                    marginBottom: '8px',
                    letterSpacing: '0.5px'
                  }}>
                    Email Address
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Mail 
                      size={18} 
                      color="rgba(201, 187, 160, 0.4)" 
                      style={{
                        position: 'absolute',
                        left: '16px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        pointerEvents: 'none'
                      }}
                    />
                    <input 
                      type="email" 
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                      placeholder="your@email.com"
                      style={{
                        width: '100%',
                        padding: '14px 16px 14px 46px',
                        background: 'rgba(0, 0, 0, 0.3)',
                        border: '1px solid rgba(201, 187, 160, 0.2)',
                        borderRadius: '8px',
                        color: '#ffffff',
                        fontSize: '15px',
                        outline: 'none',
                        transition: 'all 0.3s ease',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#c9bba0';
                        e.target.style.background = 'rgba(0, 0, 0, 0.5)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(201, 187, 160, 0.2)';
                        e.target.style.background = 'rgba(0, 0, 0, 0.3)';
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '28px' }}>
                  <label style={{
                    display: 'block',
                    color: '#c9bba0',
                    fontSize: '13px',
                    fontWeight: '600',
                    marginBottom: '8px',
                    letterSpacing: '0.5px'
                  }}>
                    Password
                  </label>
                  <div style={{ position: 'relative' }}>
                    <Lock 
                      size={18} 
                      color="rgba(201, 187, 160, 0.4)" 
                      style={{
                        position: 'absolute',
                        left: '16px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        pointerEvents: 'none'
                      }}
                    />
                    <input 
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      required
                      placeholder="Create a password"
                      style={{
                        width: '100%',
                        padding: '14px 46px 14px 46px',
                        background: 'rgba(0, 0, 0, 0.3)',
                        border: '1px solid rgba(201, 187, 160, 0.2)',
                        borderRadius: '8px',
                        color: '#ffffff',
                        fontSize: '15px',
                        outline: 'none',
                        transition: 'all 0.3s ease',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#c9bba0';
                        e.target.style.background = 'rgba(0, 0, 0, 0.5)';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(201, 187, 160, 0.2)';
                        e.target.style.background = 'rgba(0, 0, 0, 0.3)';
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: 'absolute',
                        right: '16px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        padding: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'opacity 0.2s ease'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                      onMouseLeave={(e) => e.currentTarget.style.opacity = '0.6'}
                    >
                      {showPassword ? (
                        <EyeOff size={18} color="rgba(201, 187, 160, 0.6)" />
                      ) : (
                        <Eye size={18} color="rgba(201, 187, 160, 0.6)" />
                      )}
                    </button>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '16px',
                    background: loading ? 'rgba(201, 187, 160, 0.5)' : '#c9bba0',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#120d09',
                    fontSize: '15px',
                    fontWeight: '600',
                    letterSpacing: '1px',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease',
                    textTransform: 'uppercase',
                  }}
                  onMouseEnter={(e) => {
                    if (!loading) {
                      e.target.style.background = '#d4c5a8';
                      e.target.style.transform = 'translateY(-2px)';
                      e.target.style.boxShadow = '0 8px 20px rgba(201, 187, 160, 0.3)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = loading ? 'rgba(201, 187, 160, 0.5)' : '#c9bba0';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </button>
              </form>
              
              <div style={{
                marginTop: '28px',
                paddingTop: '24px',
                borderTop: '1px solid rgba(201, 187, 160, 0.1)',
                textAlign: 'center'
              }}>
                <p style={{ 
                  color: 'rgba(231, 220, 199, 0.7)', 
                  fontSize: '14px',
                  margin: 0
                }}>
                  Already have an account?{' '}
                  <Link 
                    to="/login" 
                    style={{
                      color: '#c9bba0',
                      textDecoration: 'none',
                      fontWeight: '600',
                      transition: 'color 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.color = '#e7dcc7'}
                    onMouseLeave={(e) => e.target.style.color = '#c9bba0'}
                  >
                    Sign In
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
