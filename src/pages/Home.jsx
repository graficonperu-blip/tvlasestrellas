import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import VideoGrid from '../components/VideoGrid';
import HeroSlider from '../components/HeroSlider';
import { mockVideos } from '../data/mockVideos';

const Home = ({ searchQuery }) => {
  const { regionId } = useParams();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('Todos');

  const categories = ['Todos', 'Deportes'];

  useEffect(() => {
    document.title = "Inicio - TV LAS ESTRELLAS";
    if (regionId && !searchQuery) {
       const firstVideo = mockVideos.find(v => v.region === regionId);
       if (firstVideo) {
         navigate(`/video/${firstVideo.id}`);
       }
    }
  }, [regionId, navigate, searchQuery]);

  const isDefaultView = !regionId && !searchQuery;
  const heroVideo = mockVideos[0];

  return (
    <div className="home-content">
      {isDefaultView && <HeroSlider />}

      {isDefaultView && (
        <div className="mobile-hide-recommendations">
          <div className="section-header" style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: '700' }}>Canales Recomendados</h2>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-color)', boxShadow: '0 0 10px var(--accent-glow)' }}></span>
          </div>

          <div className="category-chips-container">
            {categories.map(cat => (
              <button 
                key={cat} 
                className={`category-chip ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {!isDefaultView && (
        <div className="section-header" style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: '700' }}>
            {searchQuery ? `Resultados para "${searchQuery}"` : `Canales de ${regionId}`}
          </h2>
        </div>
      )}

      <VideoGrid searchQuery={searchQuery} activeCategory={activeCategory} />
    </div>
  );
};

export default Home;
