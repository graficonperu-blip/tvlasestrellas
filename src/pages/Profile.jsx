import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Calendar, Settings, Shield, Bell, Heart, History, Crown } from 'lucide-react';

const Profile = ({ user }) => {
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="empty-state">
        <User size={64} style={{ marginBottom: '16px', opacity: 0.3 }} />
        <h2>Inicia sesión para ver tu perfil</h2>
        <button className="auth-btn" onClick={() => navigate('/login')} style={{ marginTop: '16px' }}>
          Acceder ahora
        </button>
      </div>
    );
  }

  const joinDate = user.metadata?.creationTime 
    ? new Date(user.metadata.creationTime).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })
    : 'No disponible';

  return (
    <div className="profile-page" style={{ padding: '24px', maxWidth: '1000px', margin: '0 auto' }}>
      <div className="profile-header" style={{ display: 'flex', alignItems: 'center', gap: '32px', marginBottom: '48px', padding: '32px', backgroundColor: 'var(--bg-secondary)', borderRadius: '16px' }}>
        <div className="profile-avatar-large" style={{ width: '120px', height: '120px', borderRadius: '50%', backgroundColor: '#3498db', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', fontWeight: 'bold', overflow: 'hidden' }}>
          {user.photoURL ? (
            <img src={user.photoURL} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <span>{user.displayName ? user.displayName.charAt(0).toUpperCase() : (user.email ? user.email.charAt(0).toUpperCase() : 'U')}</span>
          )}
        </div>
        <div className="profile-info">
          <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>{user.displayName || user.email?.split('@')[0] || "Usuario de TV LAS ESTRELLAS"}</h1>
          <p style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Mail size={16} /> {user.email || 'Sin correo asociado'}
          </p>
          <div style={{ display: 'flex', gap: '16px' }}>
            <button className="action-btn" onClick={() => navigate('/settings')} style={{ backgroundColor: 'var(--bg-tertiary)' }}>
              <Settings size={18} /> Editar Perfil
            </button>
            <button 
              className="action-btn" 
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert('¡Enlace de perfil copiado al portapapeles!');
              }}
              style={{ backgroundColor: 'var(--bg-tertiary)' }}
            >
               Compartir
            </button>
          </div>
        </div>
      </div>

      <div className="profile-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        <div className="profile-card" style={{ padding: '24px', backgroundColor: 'var(--bg-secondary)', borderRadius: '16px' }}>
          <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Shield size={20} color="#3ea6ff" /> Detalles de la cuenta
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
              <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                {user?.isPremium ? (
                  <span style={{ color: '#f1c40f', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Crown size={14} fill="#f1c40f" /> Miembro Premium
                  </span>
                ) : (
                  'Plan Estándar'
                )}
              </span>
              <span>•</span>
              <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>0 suscriptores</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Miembro desde</span>
              <span>{joinDate}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Estado</span>
              <span style={{ color: '#2ecc71', fontWeight: 'bold' }}>Verificado</span>
            </div>
          </div>
        </div>

        <div className="profile-card" style={{ padding: '24px', backgroundColor: 'var(--bg-secondary)', borderRadius: '16px' }}>
          <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <History size={20} color="#f1c40f" /> Actividad reciente
          </h3>
          <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-secondary)' }}>
            <p>No hay actividad reciente para mostrar.</p>
          </div>
        </div>

        <div className="profile-card" style={{ padding: '24px', backgroundColor: 'var(--bg-secondary)', borderRadius: '16px' }}>
          <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Heart size={20} color="#e74c3c" /> Canales Favoritos
          </h3>
          <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-secondary)' }}>
            <p>Aún no has guardado ningún canal.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
