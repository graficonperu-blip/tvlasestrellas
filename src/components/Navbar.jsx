import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Bell, User, LogOut, Settings as SettingsIcon, Menu, ShieldCheck, Video, Mic } from 'lucide-react';

const Navbar = ({ toggleSidebar, user, onLogout, searchQuery, setSearchQuery }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="icon-button" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>
        <Link to="/" className="logo-container">
          <img src="/logo_stars.png" alt="TV LAS ESTRELLAS" />
          <span className="brand-text">TV LAS ESTRELLAS</span>
        </Link>
      </div>
      
      <div className="search-container">
        <input 
          type="text" 
          className="search-input" 
          placeholder="Buscar canales vivos..." 
          value={searchQuery || ''}
          onChange={(e) => {
             setSearchQuery(e.target.value);
             if (window.location.pathname !== '/' && !window.location.pathname.startsWith('/country/')) {
                navigate('/');
             }
          }}
          onKeyDown={(e) => {
             if(e.key === 'Enter') navigate('/');
          }}
        />
        <button className="search-button" title="Buscar" onClick={() => navigate('/')}>
          <Search size={20} />
        </button>
        <button className="icon-button hidden-mobile" style={{ marginLeft: '12px', backgroundColor: 'var(--bg-secondary)' }} title="Búsqueda por voz">
          <Mic size={20} />
        </button>
      </div>

      <div className="navbar-right">
        <button className="icon-button hidden-mobile">
          <Video size={24} />
        </button>
        <button className="icon-button hidden-mobile">
          <Bell size={24} />
        </button>
        
        {user ? (
          <div style={{ position: 'relative' }}>
            <div 
              className="profile-pic" 
              onClick={() => setShowDropdown(!showDropdown)}
              style={{ cursor: 'pointer', backgroundColor: '#3498db', overflow: 'hidden' }}
            >
              {user.photoURL ? (
                <img src={user.photoURL} alt="User" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'
              )}
            </div>
            
            {showDropdown && (
              <div className="profile-dropdown">
                <div style={{ padding: '12px', borderBottom: '1px solid var(--divider-color)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div 
                    style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#3498db', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}
                  >
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="User" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'
                    )}
                  </div>
                  <div style={{ overflow: 'hidden' }}>
                    <div style={{ fontWeight: 'bold', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{user.displayName || user.email?.split('@')[0] || "Usuario"}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{user.email || 'Sin correo'}</div>
                  </div>
                </div>
                <div style={{ padding: '8px 0' }}>
                  <button className="dropdown-item" onClick={() => { navigate('/profile'); setShowDropdown(false); }}>
                    <User size={18} /> Tu canal
                  </button>
                  <button className="dropdown-item" onClick={() => { navigate('/settings'); setShowDropdown(false); }}>
                    <SettingsIcon size={18} /> Configuración
                  </button>
                  <div style={{ height: '1px', backgroundColor: 'var(--divider-color)', margin: '8px 0' }}></div>
                  {user?.role === 'admin' && (
                    <Link to="/admin" className="dropdown-item" onClick={() => setShowDropdown(false)} style={{ color: '#3ea6ff', fontWeight: 'bold' }}>
                      <ShieldCheck size={18} />
                      <span>Panel Admin</span>
                    </Link>
                  )}
                  <button className="dropdown-item" onClick={() => { onLogout(); setShowDropdown(false); }}>
                    <LogOut size={18} /> Cerrar Sesión
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <button className="auth-btn" onClick={() => navigate('/login')}>
            <User size={18} /> <span>Acceder</span>
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
