'use client';

import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { AlertCircle, Loader2 } from 'lucide-react';

interface VideoPlayerProps {
  url: string;
  className?: string;
}

export function VideoPlayer({ url, className }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (url.includes('.php') || url.includes('.html') || url.includes('iframe')) {
      // It's an iframe embed, skip video/HLS logic
      Promise.resolve().then(() => {
        setLoading(true);
        setError(null);
      });
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;

    const playVideo = () => {
      video.play().catch(e => {
        console.error("Auto-play failed:", e);
      });
    };

    Promise.resolve().then(() => {
      setError(null);
      setLoading(true);
    });

    if (url.includes('.m3u8')) {
      if (Hls.isSupported()) {
        hls = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
          backBufferLength: 60,
          manifestLoadingMaxRetry: 15,
          manifestLoadingRetryDelay: 1000,
          levelLoadingMaxRetry: 10,
          xhrSetup: (xhr) => {
            xhr.withCredentials = false;
          }
        });
        
        hls.loadSource(url);
        hls.attachMedia(video);
        
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          setLoading(false);
          playVideo();
        });

        hls.on(Hls.Events.ERROR, (_event, data) => {
          if (data.fatal) {
            console.error("HLS Fatal Error:", data);
            switch (data.type) {
              case Hls.ErrorTypes.NETWORK_ERROR:
                // Silent internal recovery
                hls?.startLoad();
                // We don't set error immediately, give it space to recover
                break;
              case Hls.ErrorTypes.MEDIA_ERROR:
                hls?.recoverMediaError();
                break;
              default:
                setError("La transmisión no está disponible en este momento.");
                hls?.destroy();
                break;
            }
          }
        });
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = url;
        video.addEventListener('loadedmetadata', () => {
          setLoading(false);
          playVideo();
        });
        video.addEventListener('error', () => {
          setError("Este canal no es compatible con su navegador.");
          setLoading(false);
        });
      } else {
        Promise.resolve().then(() => {
          setError("Su navegador no soporta reproducción HLS.");
          setLoading(false);
        });
      }
    } else {
      video.src = url;
      video.addEventListener('canplay', () => {
        setLoading(false);
        playVideo();
      });
      video.addEventListener('error', () => {
        setError("Error al cargar el archivo de video.");
        setLoading(false);
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [url, retryCount]);

  const handleRetry = () => {
    setRetryCount(prev => prev + 1);
  };

  return (
    <div className={`relative ${className} bg-black flex items-center justify-center group/player`}>
      {(url.includes('.php') || url.includes('.html') || url.includes('iframe')) ? (
        <iframe
          src={url}
          className="w-full h-full border-0"
          allowFullScreen
          allow="autoplay; fullscreen; encrypted-media"
          sandbox="allow-same-origin allow-scripts allow-forms"
          onLoad={() => setLoading(false)}
        />
      ) : (
        <video
          ref={videoRef}
          className="w-full h-full"
          controls
          playsInline
        />
      )}
      
      {loading && !error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm z-10">
          <Loader2 className="w-10 h-10 text-neon-cyan animate-spin mb-4" />
          <p className="text-white/60 animate-pulse text-sm font-mono uppercase tracking-widest">Sincronizando señal...</p>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 p-6 text-center z-20">
          <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <h3 className="text-white font-bold mb-2">Señal no disponible</h3>
          <p className="text-white/40 text-xs max-w-xs mb-6">{error}</p>
          <div className="flex flex-col gap-2 w-full max-w-[200px]">
             <button 
              onClick={handleRetry}
              className="px-4 py-2 bg-neon-cyan/20 border border-neon-cyan/40 hover:bg-neon-cyan/30 text-neon-cyan rounded-lg text-xs font-bold transition-all"
             >
               Reintentar Conexión
             </button>
             <button 
              onClick={() => setError(null)} // This will allow the component to try again if it's a transient UI error
              className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white/60 rounded-lg text-xs"
             >
               Cerrar Aviso
             </button>
          </div>
        </div>
      )}
    </div>
  );
}
