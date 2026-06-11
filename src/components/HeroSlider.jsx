import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';

const sliderData = [
  {
    id: "soccer-final",
    title: "LA GRAN FINAL EN VIVO",
    subtitle: "Siente la emoción del estadio desde tu casa. Los mejores torneos del mundo en alta definición.",
    video: "/video1.mp4",
    videoId: "1", // ESPN
    badge: "MUNDIAL"
  },
  {
    id: "soccer-goal",
    title: "MOMENTOS QUE HACEN HISTORIA",
    subtitle: "Cada gol, cada jugada, cada victoria. Revive la magia del fútbol internacional en directo.",
    video: "/video2.mp4",
    videoId: "23", // Liga1 MAX or similar
    badge: "EXCLUSIVO"
  }
];

const SlideVideo = ({ src, isActive }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      if (isActive) {
        videoRef.current.play().catch((err) => {
          console.log("Autoplay prevented:", err);
        });
      } else {
        videoRef.current.pause();
      }
    }
  }, [isActive]);

  return (
    <video
      ref={videoRef}
      src={src}
      className="slide-bg-video"
      loop
      muted
      playsInline
    />
  );
};

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderData.length);
    }, 8000); // 8 seconds per slide for a better video watch time
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % sliderData.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + sliderData.length) % sliderData.length);

  return (
    <div className="hero-slider-container">
      {sliderData.map((slide, index) => {
        const isActive = index === currentSlide;
        return (
          <div 
            key={slide.id} 
            className={`hero-slide ${isActive ? 'active' : ''}`}
          >
            <div className="slide-image-wrapper">
              {slide.video ? (
                <SlideVideo src={slide.video} isActive={isActive} />
              ) : (
                <img src={slide.image} alt={slide.title} className="slide-bg-image" />
              )}
              <div className="slide-overlay"></div>
            </div>
            
            <div className="slide-content">
              <span className="slide-badge">{slide.badge}</span>
              <h1 className="slide-title">{slide.title}</h1>
              <p className="slide-subtitle">{slide.subtitle}</p>
              <div className="slide-actions">
                <button 
                  className="slide-btn primary"
                  onClick={() => navigate(`/video/${slide.videoId}`)}
                >
                  <Play size={20} fill="currentColor" /> Ver Ahora
                </button>
                <button className="slide-btn secondary" onClick={() => alert("Añadido a favoritos")}>
                  Más información
                </button>
              </div>
            </div>
          </div>
        );
      })}

      <div className="slider-controls">
        <button onClick={prevSlide} className="slider-arrow prev">
          <ChevronLeft size={24} />
        </button>
        <button onClick={nextSlide} className="slider-arrow next">
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="slider-dots">
        {sliderData.map((_, index) => (
          <div 
            key={index} 
            className={`slider-dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
