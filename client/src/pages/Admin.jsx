import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Users, FileText, MessageSquare, Image as ImageIcon } from 'lucide-react';
import { apiUrl } from '../utils/api';

const Admin = () => {
  const { token, user } = useAuth();
  const [stats, setStats] = useState({ usersCount: 0, reviewsCount: 0, itemsCount: 0, contactsCount: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch(apiUrl('/api/admin/dashboard'), {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };
    
    if (token && user?.role === 'ADMIN') {
      fetchStats();
    }
  }, [token, user]);

  if (loading) {
    return <div className="section"><div className="container flex justify-center"><div className="spinner" /></div></div>;
  }

  return (
    <div className="animate-fade-in">
      <section className="section bg-walnut-deep pb-0">
        <div className="container">
          <div className="section-head mb-8">
            <div>
              <span className="section-num">ADMIN</span>
              <h1 className="section-title">Dashboard Overview</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container">
          <div className="grid md-grid-cols-4 grid-cols-2 sm-grid-cols-1 gap-6 mb-12">
            <div className="card card-body bg-walnut">
              <div className="flex items-center gap-4">
                <div style={{ padding: '12px', background: 'rgba(193,89,47,0.1)', borderRadius: '8px', color: 'var(--clay)' }}>
                  <Users size={24} />
                </div>
                <div>
                  <h3 className="m-0" style={{ fontSize: '24px' }}>{stats.usersCount}</h3>
                  <p className="text-travertine-dim m-0" style={{ fontSize: '14px' }}>Total Users</p>
                </div>
              </div>
            </div>
            
            <div className="card card-body bg-walnut">
              <div className="flex items-center gap-4">
                <div style={{ padding: '12px', background: 'rgba(193,89,47,0.1)', borderRadius: '8px', color: 'var(--clay)' }}>
                  <FileText size={24} />
                </div>
                <div>
                  <h3 className="m-0" style={{ fontSize: '24px' }}>{stats.itemsCount}</h3>
                  <p className="text-travertine-dim m-0" style={{ fontSize: '14px' }}>Menu Items</p>
                </div>
              </div>
            </div>
            
            <div className="card card-body bg-walnut">
              <div className="flex items-center gap-4">
                <div style={{ padding: '12px', background: 'rgba(193,89,47,0.1)', borderRadius: '8px', color: 'var(--clay)' }}>
                  <MessageSquare size={24} />
                </div>
                <div>
                  <h3 className="m-0" style={{ fontSize: '24px' }}>{stats.reviewsCount}</h3>
                  <p className="text-travertine-dim m-0" style={{ fontSize: '14px' }}>Reviews</p>
                </div>
              </div>
            </div>

            <div className="card card-body bg-walnut">
              <div className="flex items-center gap-4">
                <div style={{ padding: '12px', background: 'rgba(193,89,47,0.1)', borderRadius: '8px', color: 'var(--clay)' }}>
                  <ImageIcon size={24} />
                </div>
                <div>
                  <h3 className="m-0" style={{ fontSize: '24px' }}>{stats.contactsCount}</h3>
                  <p className="text-travertine-dim m-0" style={{ fontSize: '14px' }}>Messages</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="card card-body">
            <h3 className="mb-4">Admin Management</h3>
            <p className="text-travertine-dim">Admin functionality endpoints exist in the backend (CRUD for menu, review moderation, user management). The UI for these sections can be expanded here.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admin;
