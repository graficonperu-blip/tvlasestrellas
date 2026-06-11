import React, { useState, useEffect, useRef } from 'react';
import { Crown, Check, Zap, Star, ShieldCheck, Play, Link as LinkIcon, Tv, Layout, AlertCircle } from 'lucide-react';
import Hls from 'hls.js';

const Premium = ({ user }) => {
  const [url, setUrl] = useState('');
  const [playingUrl, setPlayingUrl] = useState('');
  const videoRef = useRef(null);

  const testChannels = [
    { name: 'Señal de Prueba 1 (HLS)', url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8', desc: 'Calidad 4K Demo' },
    { name: 'Señal de Prueba 2 (HD)', url: 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8', desc: 'Película Sintel' },
    { name: 'Video MP4 Demo', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', desc: 'Prueba de Formato MP4' }
  ];

  useEffect(() => {
    if (playingUrl && videoRef.current) {
      const video = videoRef.current;
      if (playingUrl.includes('.m3u8')) {
        if (Hls.isSupported()) {
          const hls = new Hls();
          hls.loadSource(playingUrl);
          hls.attachMedia(video);
          hls.on(Hls.Events.MANIFEST_PARSED, () => video.play());
        } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
          video.src = playingUrl;
          video.addEventListener('loadedmetadata', () => video.play());
        }
      } else {
        video.src = playingUrl;
        video.play().catch(e => console.error("Error auto-playing:", e));
      }
    }
  }, [playingUrl]);

  const plans = [
    {
      id: 'free',
      name: 'Estándar',
      price: ' 0.00',
      period: 'para siempre',
      features: ['Acceso a canales públicos', 'Calidad HD (720p)', 'Con anuncios', '1 dispositivo a la vez'],
      buttonText: 'Plan Actual',
      premium: false
    },
    {
      id: 'premium',
      name: 'Premium Live',
      price: '$ 3.00',
      period: 'al mes',
      features: ['Todos los canales exclusivos', 'Calidad Ultra HD', 'Sin anuncios publicitarios', 'Hasta 3 dispositivos simultáneos', 'Soporte prioritario 24/7', 'Acceso anticipado a eventos'],
      buttonText: 'Obtener Premium',
      premium: true,
      popular: true
    }
  ];

  // SI EL USUARIO NO ES PREMIUM, MOSTRAR PLANES
  if (!user?.isPremium) {
    return (
      <div className="premium-page" style={{ padding: '40px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', backgroundColor: 'rgba(241, 196, 15, 0.1)', borderRadius: '24px', color: '#f1c40f', marginBottom: '24px' }}>
            <Crown size={20} fill="#f1c40f" />
            <span style={{ fontWeight: 'bold', fontSize: '14px', textTransform: 'uppercase' }}>Experiencia VIP</span>
          </div>
          <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '16px' }}>Lleva tu TV al <span style={{ color: '#f1c40f' }}>Siguiente Nivel</span></h1>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>Suscríbete a TV ESTRELLAS Premium y disfruta de tus canales favoritos sin interrupciones y con acceso a nuestro Reproductor Universal.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px', marginBottom: '80px' }}>
          {plans.map((plan) => (
            <div key={plan.id} style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: '24px', padding: '40px', border: plan.popular ? '2px solid #f1c40f' : '1px solid var(--divider-color)', position: 'relative' }}>
              {plan.popular && <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#f1c40f', color: '#000', padding: '4px 16px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>RECOMENDADO</div>}
              <div style={{ marginBottom: '32px' }}>
                <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>{plan.name}</h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                  <span style={{ fontSize: '36px', fontWeight: 'bold' }}>{plan.price}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>/{plan.period}</span>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                {plan.features.map((feature, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '15px' }}>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: plan.premium ? 'rgba(241, 196, 15, 0.2)' : 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Check size={12} color={plan.premium ? '#f1c40f' : '#fff'} /></div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => { if (plan.premium) { const msg = encodeURIComponent(`Hola, deseo el plan ${plan.name} por ${plan.price}`); window.open(`https://wa.me/+51930931772?text=${msg}`, '_blank'); } }} style={{ width: '100%', padding: '16px', borderRadius: '12px', border: 'none', backgroundColor: plan.premium ? '#f1c40f' : 'rgba(255,255,255,0.1)', color: plan.premium ? '#000' : '#fff', fontWeight: 'bold', cursor: 'pointer' }}>{plan.buttonText}</button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // SI EL USUARIO ES PREMIUM, MOSTRAR REPRODUCTOR
  return (
    <div className="premium-player-container" style={{ padding: '32px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
        <div style={{ padding: '12px', backgroundColor: '#f1c40f', borderRadius: '12px', color: '#000' }}><Tv size={24} /></div>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>Consola IPTV Premium</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Carga tus propias listas o canales en vivo</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '24px' }}>
        {/* Lado Izquierdo: Reproductor */}
        <div>
          <div style={{ backgroundColor: '#000', borderRadius: '16px', overflow: 'hidden', aspectRatio: '16/9', border: '1px solid var(--divider-color)', position: 'relative' }}>
            {playingUrl ? (
              <video ref={videoRef} controls style={{ width: '100%', height: '100%' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', gap: '16px' }}>
                <Play size={48} opacity={0.3} />
                <span>Selecciona o carga una señal para empezar</span>
              </div>
            )}
          </div>

          <div style={{ marginTop: '24px', backgroundColor: 'var(--bg-secondary)', padding: '24px', borderRadius: '16px', border: '1px solid var(--divider-color)' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><LinkIcon size={18} /> Cargar URL Directa</h3>
            <div style={{ display: 'flex', gap: '12px' }}>
              <input 
                type="text" 
                placeholder="Pega aquí tu enlace m3u8, ts o mp4..." 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                style={{ flex: 1, padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(0,0,0,0.3)', border: '1px solid var(--divider-color)', color: '#fff' }}
              />
              <button 
                onClick={() => setPlayingUrl(url)}
                style={{ padding: '12px 24px', backgroundColor: '#f1c40f', color: '#000', borderRadius: '8px', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}
              >
                Cargar Señal
              </button>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <AlertCircle size={14} /> Soporta formatos m3u8, mp4, mov y avi.
            </p>
          </div>
        </div>

        {/* Lado Derecho: Canales de Prueba */}
        <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '24px', borderRadius: '16px', border: '1px solid var(--divider-color)' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}><Layout size={18} /> Señales de Prueba</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {testChannels.map((ch, i) => (
              <div 
                key={i} 
                onClick={() => setPlayingUrl(ch.url)}
                style={{ 
                  padding: '16px', 
                  borderRadius: '12px', 
                  backgroundColor: playingUrl === ch.url ? 'rgba(241, 196, 15, 0.1)' : 'rgba(255,255,255,0.05)',
                  border: playingUrl === ch.url ? '1px solid #f1c40f' : '1px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <h4 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '4px', color: playingUrl === ch.url ? '#f1c40f' : '#fff' }}>{ch.name}</h4>
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{ch.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Premium;
