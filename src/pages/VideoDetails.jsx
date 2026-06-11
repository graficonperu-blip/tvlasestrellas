import React, { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ThumbsUp, ThumbsDown, Share, Download, MoreHorizontal, X, MessageCircle, Tv, ShieldCheck, ShieldOff } from 'lucide-react';
import { mockVideos } from '../data/mockVideos';
import { auth, db } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { getChannelLogo } from '../utils/getChannelLogo';

const VideoDetails = () => {
  const { id } = useParams();
  const video = mockVideos.find(v => v.id === id) || mockVideos[0];
  const videoRef = useRef(null);
  
  const countryVideos = mockVideos.filter(v => v.region === video.region && v.id !== video.id);
  const generalRecommendedVideos = mockVideos.filter(v => v.id !== video.id);

  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [isAdBlockActive, setIsAdBlockActive] = useState(true);
  
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [currentUser, setCurrentUser] = useState(null);

  const [logoSrc, setLogoSrc] = useState(
    video.channelAvatar && video.channelAvatar !== "/logo_banana.png" 
      ? video.channelAvatar 
      : getChannelLogo(video.title)
  );

  const handleLogoError = () => {
    const shortName = video.title.split('-')[0].trim().replace(/\s/g, '');
    setLogoSrc(`https://ui-avatars.com/api/?name=${encodeURIComponent(shortName)}&background=0f0f0f&color=fff&bold=true&size=256`);
  };

  useEffect(() => {
    setLogoSrc(video.channelAvatar && video.channelAvatar !== "/logo_banana.png" ? video.channelAvatar : getChannelLogo(video.title));
  }, [video]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  // Auto-reproduce when switching videos and scrolls to top + SEO Título Dinámico
  useEffect(() => {
    // Como el scroll sucede en .content-area, debemos targetear su ID.
    const scrollContainer = document.getElementById('content-scroll');
    if (scrollContainer) {
      scrollContainer.scrollTop = 0;
    } else {
      window.scrollTo(0, 0); // fallback
    }

    document.title = `${video.title} - TV LAS ESTRELLAS`;
    if (videoRef.current) {
        videoRef.current.load();
        videoRef.current.play().catch(e => console.log("Autoplay prevented:", e));
    }
    // Reiniciar estados visuales en nuevo video
    setIsLiked(false);
  }, [id, video.title]);

  // Listener de Comentarios en Vivo
  useEffect(() => {
    const q = query(collection(db, `videos/${id}/comments`), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setComments(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, [id]);

  const sendComment = async () => {
    if (newComment.trim() !== "") {
      if (!auth.currentUser) {
        alert("Inicia sesión con Google para comentar.");
        return;
      }
      try {
        await addDoc(collection(db, `videos/${id}/comments`), {
          text: newComment,
          userId: auth.currentUser.uid,
          userName: auth.currentUser.displayName || "Usuario",
          userPhoto: auth.currentUser.photoURL || "https://ui-avatars.com/api/?name=U",
          timestamp: serverTimestamp()
        });
        setNewComment("");
      } catch (err) {
        console.error("Error al publicar:", err);
        alert("Error de base de datos Firestore: Asegúrate de que las reglas de tu base de datos permitan lectura/escritura (Modo de prueba). Detalle: " + err.message);
      }
    }
  };

  const handlePostComment = (e) => {
    if (e.key === "Enter") {
      sendComment();
    }
  };

  const toggleSubscribe = () => setIsSubscribed(!isSubscribed);
  const toggleLike = () => setIsLiked(!isLiked);

  return (
    <>
    <div className={`video-details-page-container ${isTheaterMode ? 'theater-mode' : ''}`} style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Cinematic Background */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '600px', backgroundImage: `url(${video.thumbnail})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.15, filter: 'blur(100px)', zIndex: -1 }}></div>
      
      <div className="video-details-page">
        <div className="primary-column">
          <div className="player-container">
            {video.youtubeId ? (
              <iframe 
                className="video-element"
                src={video.youtubeId}
                frameBorder="0"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
                {...(isAdBlockActive ? { sandbox: 'allow-scripts allow-same-origin allow-presentation allow-forms' } : {})}
              ></iframe>
            ) : (
              <div className="video-element" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#000', color: '#fff' }}>
                No hay link disponible
              </div>
            )}
          </div>

          {/* Anti-Ad Filter Bar - Desktop Only */}
          <div className="adblock-toggle-bar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, minWidth: 0 }}>
              {isAdBlockActive ? <ShieldCheck size={14} style={{ color: '#00e676', flexShrink: 0 }} /> : <ShieldOff size={14} style={{ color: '#ff5252', flexShrink: 0 }} />}
              <span style={{ fontWeight: '600', fontSize: '11px', letterSpacing: '0.3px', whiteSpace: 'nowrap' }}>FILTRO ANTI-PUBLICIDAD Y ANTI-SPAM</span>
              {isAdBlockActive && (
                <span style={{ 
                  background: 'rgba(0, 230, 118, 0.15)', 
                  color: '#00e676', 
                  padding: '1px 7px', 
                  borderRadius: '3px', 
                  fontSize: '9px', 
                  fontWeight: 'bold', 
                  letterSpacing: '0.3px',
                  border: '1px solid rgba(0, 230, 118, 0.3)',
                  flexShrink: 0
                }}>BLOQUEO ACTIVO</span>
              )}
              <span style={{ color: 'var(--text-secondary)', fontSize: '10px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                — {isAdBlockActive ? 'Bloquea anuncios intrusivos, redirecciones y spam de reproductores externos.' : 'Filtro desactivado. Los anuncios del reproductor externo pueden aparecer.'}
              </span>
            </div>
            <button 
              onClick={() => setIsAdBlockActive(!isAdBlockActive)}
              style={{
                padding: '3px 12px',
                borderRadius: '4px',
                border: isAdBlockActive ? '1px solid rgba(255, 82, 82, 0.5)' : '1px solid rgba(0, 230, 118, 0.5)',
                background: isAdBlockActive ? 'rgba(255, 82, 82, 0.1)' : 'rgba(0, 230, 118, 0.1)',
                color: isAdBlockActive ? '#ff5252' : '#00e676',
                fontWeight: 'bold',
                fontSize: '10px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                flexShrink: 0,
                letterSpacing: '0.3px'
              }}
            >
              {isAdBlockActive ? 'Desactivar' : 'Activar'}
            </button>
          </div>
          
          <div className="video-info-section">
            <h1 className="video-title-large">{video.title}</h1>
            
            <div className="video-actions-row">
              <div className="channel-info-large">
                <img src={logoSrc} alt={video.channelName} onError={handleLogoError} className="channel-avatar-large" />
                <div>
                  <h3 className="channel-name" style={{ fontWeight: 'bold', fontSize: '18px' }}>{video.channelName}</h3>
                  <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{isSubscribed ? '1,000,001' : '1M'} suscriptores</span>
                </div>
                <button 
                  className={`subscribe-btn ${isSubscribed ? 'subscribed' : ''}`}
                  onClick={toggleSubscribe}
                >
                  {isSubscribed ? 'Suscrito' : 'Suscribirse'}
                </button>
              </div>
            
            <div className="actions-buttons" style={{ overflowX: 'auto' }}>
              <button className={`action-btn ${isLiked && !isDisliked ? 'liked' : ''}`} onClick={() => { setIsLiked(!isLiked); setIsDisliked(false); }}>
                <ThumbsUp size={18} fill={isLiked && !isDisliked ? "currentColor" : "none"} /> {isLiked && !isDisliked ? '12.1K' : '12K'}
                <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--divider-color)', margin: '0 8px' }}></div>
                <div onClick={(e) => { e.stopPropagation(); setIsDisliked(!isDisliked); setIsLiked(false); }}>
                  <ThumbsDown size={18} fill={isDisliked ? "currentColor" : "none"} />
                </div>
              </button>
              <button className="action-btn" onClick={() => setShowShareModal(true)}>
                <Share size={18} /> Compartir
              </button>

              <button className="icon-button" style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: '50%' }} onClick={() => {
                alert("Opciones adicionales:\n- Reportar canal\n- No me interesa\n- Guardar en lista de reproducción");
              }}>
                <MoreHorizontal size={18} />
              </button>
            </div>
          </div>
          


          <div className="comments-section" style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--divider-color)' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '12px' }}>{comments.length} comentarios</h3>
            
            <div className="comment-input-row" style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
              <div className="user-avatar-placeholder" style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', fontWeight: 'bold', flexShrink: 0, overflow: 'hidden' }}>
                {currentUser && currentUser.photoURL ? (
                  <img src={currentUser.photoURL} alt="Tú" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : 'Tú'}
              </div>
              <div style={{ flex: 1, display: 'flex', gap: '8px', alignItems: 'center' }}>
                <input 
                  type="text" 
                  placeholder={currentUser ? "Añade un comentario..." : "Accede para poder comentar..."}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  onKeyDown={handlePostComment}
                  disabled={!currentUser}
                  style={{ flex: 1, background: 'transparent', border: 'none', borderBottom: '1px solid var(--divider-color)', padding: '8px 0', color: 'var(--text-primary)', outline: 'none', fontSize: '14px' }}
                />
                <button 
                  onClick={sendComment}
                  disabled={!currentUser || newComment.trim() === ""}
                  style={{ background: newComment.trim() === "" ? 'var(--bg-secondary)' : '#3ea6ff', color: newComment.trim() === "" ? 'var(--text-secondary)' : '#0f0f0f', padding: '8px 16px', border: 'none', borderRadius: '18px', fontWeight: 'bold', cursor: newComment.trim() === "" ? 'default' : 'pointer' }}
                >
                  Comentar
                </button>
              </div>
            </div>

            {comments.map(c => (
              <div key={c.id} className="comment" style={{ display: 'flex', gap: '16px', marginBottom: '12px' }}>
                <img src={c.userPhoto} alt={c.userName} style={{ width: '40px', height: '40px', borderRadius: '50%', flexShrink: 0, objectFit: 'cover' }} />
                <div>
                  <p style={{ fontSize: '13px', fontWeight: 'bold', marginBottom: '4px' }}>
                     {c.userName} 
                     <span style={{ color: 'var(--text-secondary)', fontWeight: 'normal', marginLeft: '8px' }}>
                        {c.timestamp ? new Date(c.timestamp.toDate()).toLocaleDateString() : 'ahora'}
                     </span>
                  </p>
                  <p style={{ fontSize: '14px' }}>{c.text}</p>
                </div>
              </div>
            ))}
            

          </div>
          
          <div className="more-channels-section" style={{ marginTop: '24px', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>Más canales en vivo de {video.region}</h3>
            <div className="channel-logos-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '16px' }}>
              {countryVideos.map(rec => {
                const logo = rec.channelAvatar && rec.channelAvatar !== "/logo_banana.png" ? rec.channelAvatar : getChannelLogo(rec.title);
                return (
                  <Link 
                    to={`/video/${rec.id}`} 
                    key={rec.id} 
                    className="channel-logo-card" 
                    style={{ 
                      display: 'flex', 
                      flexDirection: 'column', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      padding: '24px 16px', 
                      borderRadius: '16px', 
                      backgroundColor: 'var(--bg-card)', 
                      border: '1px solid var(--glass-border)',
                      backdropFilter: 'blur(20px)',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      textAlign: 'center',
                      cursor: 'pointer'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                      e.currentTarget.style.borderColor = 'var(--accent-color)';
                      e.currentTarget.style.boxShadow = '0 12px 30px rgba(255, 62, 62, 0.2)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = 'none';
                      e.currentTarget.style.backgroundColor = 'var(--bg-card)';
                      e.currentTarget.style.borderColor = 'var(--glass-border)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      backgroundColor: '#ffffff',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '12px',
                      overflow: 'hidden',
                      padding: '6px'
                    }}>
                      <img 
                        src={logo} 
                        alt={rec.channelName} 
                        style={{ 
                          width: '100%', 
                          height: '100%', 
                          objectFit: 'contain'
                        }} 
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "https://ui-avatars.com/api/?name=" + encodeURIComponent(rec.channelName) + "&background=1a1a1a&color=fff&size=256";
                        }}
                      />
                    </div>
                    <h4 style={{ 
                      fontSize: '14px', 
                      fontWeight: '600', 
                      color: 'var(--text-primary)', 
                      margin: 0, 
                      lineHeight: '1.3', 
                      display: '-webkit-box', 
                      WebkitLineClamp: 2, 
                      WebkitBoxOrient: 'vertical', 
                      overflow: 'hidden' 
                    }} title={rec.title}>
                      {rec.title}
                    </h4>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="secondary-column">
        <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '20px' }}>Canales Similares</h3>
        {generalRecommendedVideos.map(rec => (
          <Link to={`/video/${rec.id}`} key={rec.id} className="recommended-video" style={{ alignItems: 'center' }}>
            <div className="rec-logo-badge">
              <img 
                src={rec.channelAvatar && rec.channelAvatar !== "/logo_banana.png" ? rec.channelAvatar : getChannelLogo(rec.title)} 
                alt={rec.channelName} 
                className="rec-channel-logo-img" 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://ui-avatars.com/api/?name=" + encodeURIComponent(rec.channelName) + "&background=1a1a1a&color=fff&size=256";
                }}
              />
            </div>
            <div className="rec-info">
              <h4 className="rec-title" title={rec.title}>{rec.title.split('-')[0].trim()}</h4>
              <span className="rec-meta" style={{ color: '#fff', fontWeight: '500' }}>
                <span style={{ width: '8px', height: '8px', backgroundColor: '#00e676', borderRadius: '50%', display: 'inline-block', margin: '0 6px 1px 0', animation: 'blink 2s infinite', verticalAlign: 'middle' }}></span>
                Transmitiendo
              </span>
              <span className="rec-channel" style={{ marginTop: '4px', opacity: 0.6 }}>{rec.views} espectadores</span>
            </div>
          </Link>
        ))}
      </div>
      </div>
    </div>
    
      {/* Share Modal Overlay */}
      {showShareModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.75)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setShowShareModal(false)}>
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '24px', borderRadius: '12px', width: '90%', maxWidth: '400px', border: '1px solid var(--divider-color)', boxShadow: '0 10px 40px rgba(0,0,0,0.5)' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--text-primary)' }}>Compartir publicación</h3>
              <button onClick={() => setShowShareModal(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', padding: '4px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }} className="hover-bg-tertiary">
                <X size={20} />
              </button>
            </div>
            
            <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', marginBottom: '32px' }}>
              <a href={`https://api.whatsapp.com/send?text=${encodeURIComponent("⚽ ¡Mira lo que estoy viendo!\n" + video.title + "\n" + window.location.origin)}`} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', textDecoration: 'none' }}>
                 <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.2s', cursor: 'pointer' }} onMouseOver={e => e.currentTarget.style.transform='scale(1.1)'} onMouseOut={e => e.currentTarget.style.transform='scale(1)'}>
                   <MessageCircle size={28} color="white" />
                 </div>
                 <span style={{ fontSize: '13px' }}>WhatsApp</span>
              </a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.origin)}`} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', textDecoration: 'none' }}>
                 <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: '#1877F2', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.2s', cursor: 'pointer' }} onMouseOver={e => e.currentTarget.style.transform='scale(1.1)'} onMouseOut={e => e.currentTarget.style.transform='scale(1)'}>
                   <span style={{ color: 'white', fontSize: '28px', fontWeight: 'bold' }}>f</span>
                 </div>
                 <span style={{ fontSize: '13px' }}>Facebook</span>
              </a>
              <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.origin)}&text=${encodeURIComponent("Viendo en vivo: " + video.title)}`} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', textDecoration: 'none' }}>
                 <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: '#1DA1F2', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.2s', cursor: 'pointer' }} onMouseOver={e => e.currentTarget.style.transform='scale(1.1)'} onMouseOut={e => e.currentTarget.style.transform='scale(1)'}>
                   <span style={{ color: 'white', fontSize: '28px', fontWeight: 'bold' }}>𝕏</span>
                 </div>
                 <span style={{ fontSize: '13px' }}>X (Twitter)</span>
              </a>
              <div 
                onClick={() => {
                  navigator.clipboard.writeText(window.location.origin);
                  alert("✔️ ¡Enlace copiado! Abre TikTok y pégalo para compartir.");
                }} 
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', cursor: 'pointer' }}
              >
                 <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: '#000000', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.2s', border: '1px solid rgba(255,255,255,0.2)' }} onMouseOver={e => e.currentTarget.style.transform='scale(1.1)'} onMouseOut={e => e.currentTarget.style.transform='scale(1)'}>
                   <svg viewBox="0 0 24 24" width="24" height="24" fill="white">
                     <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.23.95.83 2.15 1.4 3.43 1.6v3.7c-1.57-.06-3.11-.63-4.39-1.56a8.887 8.887 0 01-1.04-.97v7.26c0 4.96-4.04 8.97-9 8.97-4.96 0-9-4.04-9-9 0-4.96 4.04-9 9-9 .13 0 .26.01.39.02v3.72c-.13-.01-.26-.02-.39-.02-2.91 0-5.28 2.37-5.28 5.28 0 2.91 2.37 5.28 5.28 5.28 2.91 0 5.28-2.37 5.28-5.28V0z" />
                   </svg>
                 </div>
                 <span style={{ fontSize: '13px' }}>TikTok</span>
              </div>
            </div>
            
            <div style={{ display: 'flex', height: '44px', borderRadius: '8px', border: '1px solid var(--divider-color)', overflow: 'hidden' }}>
              <input type="text" readOnly value={window.location.origin} style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: 'none', padding: '0 16px', color: 'var(--text-primary)', outline: 'none', fontSize: '14px' }} />
              <button 
                onClick={() => { navigator.clipboard.writeText(window.location.origin); alert("✔️ Enlace y ruta copiados"); }} 
                style={{ padding: '0 20px', backgroundColor: '#3ea6ff', border: 'none', color: '#0f0f0f', fontWeight: 'bold', cursor: 'pointer', transition: 'filter 0.2s' }}
                onMouseOver={e => e.currentTarget.style.filter='brightness(1.2)'} 
                onMouseOut={e => e.currentTarget.style.filter='brightness(1)'}
              >
                COPIAR
              </button>
            </div>
          </div>
        </div>
      )}
    
    </>
  );
};

export default VideoDetails;
