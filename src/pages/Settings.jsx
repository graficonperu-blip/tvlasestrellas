import React, { useState } from 'react';
import { Settings as SettingsIcon, Bell, Shield, Smartphone, HelpCircle, Globe, Palette, CheckCircle } from 'lucide-react';

const Settings = ({ user }) => {
  const [settings, setSettings] = useState({
    desktopNotifications: true,
    emailSummary: false,
    privateSubs: true,
    highQuality: true
  });

  const [saveStatus, setSaveStatus] = useState('');

  if (!user) return null;

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    setSaveStatus('Cambios guardados');
    setTimeout(() => setSaveStatus(''), 2000);
  };

  const handleAction = (msg) => {
    alert(msg);
  };

  const settingSections = [
    {
      title: 'General',
      icon: <SettingsIcon size={20} />,
      options: [
        { label: 'Idioma', value: 'Español (Latinoamérica)', icon: <Globe size={18} />, onClick: () => handleAction('Cambiar idioma no disponible en esta demo') },
        { label: 'Ubicación', value: 'Perú', icon: <Smartphone size={18} />, onClick: () => handleAction('Cambiar ubicación') },
        { label: 'Tema', value: 'Oscuro', icon: <Palette size={18} />, onClick: () => handleAction('Tema oscuro activado por defecto') }
      ]
    },
    {
      title: 'Notificaciones',
      icon: <Bell size={20} />,
      options: [
        { label: 'Notificaciones de escritorio', stateKey: 'desktopNotifications', toggle: true },
        { label: 'Resumen por correo electrónico', stateKey: 'emailSummary', toggle: true }
      ]
    },
    {
      title: 'Privacidad y Seguridad',
      icon: <Shield size={20} />,
      options: [
        { label: 'Mantener mis suscripciones privadas', stateKey: 'privateSubs', toggle: true },
        { label: 'Calidad de reproducción automática', stateKey: 'highQuality', toggle: true },
        { label: 'Historial de búsqueda', value: 'Gestionar', link: true, onClick: () => handleAction('Abriendo gestor de historial...') }
      ]
    }
  ];

  return (
    <div className="settings-page" style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <SettingsIcon size={32} /> Configuración
        </h1>
        {saveStatus && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#2ecc71', fontSize: '14px', animation: 'fadeIn 0.3s' }}>
            <CheckCircle size={16} /> {saveStatus}
          </div>
        )}
      </div>

      <div className="settings-container" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
        {settingSections.map((section, idx) => (
          <section key={idx}>
            <h2 style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>
              {section.title}
            </h2>
            <div className="settings-list" style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: '12px', overflow: 'hidden' }}>
              {section.options.map((opt, optIdx) => (
                <div 
                  key={optIdx} 
                  className="settings-item" 
                  onClick={opt.toggle ? () => toggleSetting(opt.stateKey) : opt.onClick}
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    padding: '16px 20px',
                    borderBottom: optIdx === section.options.length - 1 ? 'none' : '1px solid var(--divider-color)',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    {opt.icon && <span style={{ opacity: 0.7 }}>{opt.icon}</span>}
                    <span>{opt.label}</span>
                  </div>
                  <div style={{ color: opt.toggle ? 'transparent' : 'var(--accent-color)', fontWeight: '500', fontSize: '14px' }}>
                    {opt.toggle ? (
                       <div style={{ 
                         width: '40px', 
                         height: '20px', 
                         borderRadius: '10px', 
                         backgroundColor: settings[opt.stateKey] ? '#3ea6ff' : '#444', 
                         position: 'relative',
                         transition: 'background-color 0.2s'
                       }}>
                          <div style={{ 
                            width: '14px', 
                            height: '14px', 
                            borderRadius: '50%', 
                            backgroundColor: '#fff', 
                            position: 'absolute', 
                            top: '3px', 
                            left: settings[opt.stateKey] ? '23px' : '3px', 
                            transition: 'all 0.2s' 
                          }}></div>
                       </div>
                    ) : (
                      opt.value
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div style={{ marginTop: '64px', padding: '24px', borderTop: '1px solid var(--divider-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-secondary)' }}>
          <HelpCircle size={20} />
          <span>¿Necesitas ayuda con tu cuenta?</span>
        </div>
        <button 
          className="action-btn" 
          onClick={() => handleAction('¿Estás seguro de que deseas eliminar tu cuenta? Esta acción no se puede deshacer.')}
          style={{ color: '#ff4e4e', backgroundColor: 'transparent', border: '1px solid rgba(255, 78, 78, 0.2)' }}
        >
          Eliminar cuenta
        </button>
      </div>
    </div>
  );
};

export default Settings;
