import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import VideoCard from './VideoCard';
import { mockVideos } from '../data/mockVideos';

const VideoGrid = ({ searchQuery = '', activeCategory = 'Todos' }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulamos un tiempo de carga de red para mostrar el skeleton
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [searchQuery, activeCategory]);
  
  // Realizar filtro cruzado de buscar videos y categorias
  const displayVideos = mockVideos.filter(video => {
    // Filtro por categoría (simulado en base al título)
    if (activeCategory !== 'Todos') {
      const t = video.title.toLowerCase();
      if (activeCategory === 'Deportes' && !t.includes('espn') && !t.includes('dsports') && !t.includes('sport')) return false;
      if (activeCategory === 'Noticias' && !t.includes('news') && !t.includes('noticias') && !t.includes('tvn')) return false;
      if (activeCategory === 'Películas' && !t.includes('cine') && !t.includes('hbo') && !t.includes('fox') && !t.includes('movies')) return false;
      if (activeCategory === 'Infantil' && !t.includes('kids') && !t.includes('disney') && !t.includes('cartoon') && !t.includes('nick')) return false;
      if (activeCategory === 'Música' && !t.includes('mtv') && !t.includes('music') && !t.includes('hit')) return false;
    }

    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return video.title.toLowerCase().includes(q) || 
           video.channelName.toLowerCase().includes(q) ||
           video.region.toLowerCase().includes(q);
  });

  if (isLoading) {
    // Renderizamos Skeletons
    return (
      <div className="video-grid">
        {[...Array(12)].map((_, i) => (
          <div key={`skeleton-${i}`} className="video-card skeleton-card">
            <div className="thumbnail-container skeleton-thumbnail"></div>
            <div className="video-info">
              <div className="channel-avatar skeleton-avatar"></div>
              <div className="video-text" style={{ width: '100%', gap: '8px' }}>
                <div className="skeleton-text title"></div>
                <div className="skeleton-text subtitle"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (displayVideos.length === 0) {
    return <div style={{ padding: '40px', textAlign: 'center', color: '#aaa' }}>No se encontraron canales para "{searchQuery}"</div>;
  }

  return (
    <div className="video-grid">
      {displayVideos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
};

export default VideoGrid;
