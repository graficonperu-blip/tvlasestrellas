import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getChannelLogo } from '../utils/getChannelLogo';
import { Play } from 'lucide-react';

const VideoCard = ({ video }) => {
  const [logoSrc, setLogoSrc] = useState(
    video.channelAvatar && video.channelAvatar !== "/logo_banana.png" 
      ? video.channelAvatar 
      : getChannelLogo(video.title)
  );

  const handleLogoError = () => {
    // If the specific logo fails, we try a generic one based on the name
    const shortName = video.title.split('-')[0].trim().replace(/\s/g, '');
    setLogoSrc(`https://ui-avatars.com/api/?name=${encodeURIComponent(shortName)}&background=0f0f0f&color=fff&bold=true&size=256`);
  };

  return (
    <Link to={`/video/${video.id}`} className="video-card">
      <div className="thumbnail-container">
        <img 
          src={video.thumbnail} 
          alt={video.title} 
          loading="lazy" 
          className="thumbnail-bg" 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://ui-avatars.com/api/?name=" + encodeURIComponent(video.channelName) + "&background=1a1a1a&color=fff&size=256&font-size=0.33";
          }}
        />
        <div className="play-overlay">
          <Play size={48} fill="white" />
        </div>
        <img src={logoSrc} alt={video.channelName} loading="lazy" onError={handleLogoError} className="channel-logo-overlay" />
        <div className="duration-badge">{video.duration}</div>
      </div>
      <div className="video-info">
        <img src={logoSrc} alt={video.channelName} loading="lazy" onError={handleLogoError} className="channel-avatar" />
        <div className="video-text">
          <h3 className="video-title" title={video.title}>{video.title}</h3>
          <span className="channel-name">{video.channelName}</span>
          <div className="video-metadata">
            <span>{video.views}</span> • <span>{video.publishedAt}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default VideoCard;
