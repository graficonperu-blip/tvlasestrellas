import React from 'react';
import { Home, Compass, PlaySquare, MonitorPlay, Clock, ThumbsUp, MapPin, X, Crown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { mockVideos } from '../data/mockVideos';

const Sidebar = ({ isOpen, closeSidebar }) => {
  const location = useLocation();

  const handleLinkClick = () => {
    if (window.innerWidth <= 768) {
      closeSidebar();
    }
  };

  const regions = [...new Set(mockVideos.map(v => v.region))];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="mobile-sidebar-header">
        <button className="icon-button" onClick={closeSidebar}>
           <X size={24} />
        </button>
        <span style={{ fontWeight: 'bold', fontSize: '18px' }}>Menú</span>
      </div>

      <div className="sidebar-section">
        <Link to="/" className={`sidebar-item ${location.pathname === '/' ? 'active' : ''}`} onClick={handleLinkClick}>
          <Home size={22} />
          <span>Inicio TV</span>
        </Link>
        <div className="sidebar-item" onClick={() => alert("Función de Shorts interactuaría aquí")}>
          <Compass size={22} />
          <span>Shorts</span>
        </div>
        <Link to="/premium" className={`sidebar-item ${location.pathname === '/premium' ? 'active' : ''}`} onClick={handleLinkClick}>
          <Crown size={22} color="#f1c40f" />
          <span style={{ color: '#f1c40f', fontWeight: 'bold' }}>TV ESTRELLAS Premium</span>
        </Link>
      </div>
      
      <div className="sidebar-divider"></div>
      
      <div className="sidebar-section">
        <h3 style={{ padding: '8px 24px', fontSize: '16px', fontWeight: 'bold', color: 'var(--text-secondary)' }}>PAÍSES LIVE</h3>
        {regions.map((region, idx) => (
          <Link key={idx} to={`/country/${region}`} className={`sidebar-item ${location.pathname.includes(region) ? 'active' : ''}`} onClick={handleLinkClick}>
            <MapPin size={22} />
            <span style={{ textTransform: 'capitalize' }}>{region.toLowerCase()} HD</span>
          </Link>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
