import React, { useEffect, useRef, useState } from 'react';
import { FiPause, FiPlay } from 'react-icons/fi';
import { useLanguage } from '../../../context/LanguageContext';

const getPrefersReducedMotion = () => {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const ProjectMediaPreview = ({
  image,
  previewVideo,
  alt,
  mode = 'hover',
  priority = false,
  className = '',
}) => {
  const { t } = useLanguage();
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const resetTimerRef = useRef(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(getPrefersReducedMotion);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasRenderedFrame, setHasRenderedFrame] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const canPlayVideo = Boolean(previewVideo) && !hasError && !prefersReducedMotion;

  // Listen for OS reduced motion preference changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', handleChange);
      return () => mq.removeEventListener('change', handleChange);
    }
    mq.addListener(handleChange);
    return () => mq.removeListener(handleChange);
  }, []);

  // Cleanup reset timer on unmount
  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  // Autoplay mode: observe viewport intersection
  useEffect(() => {
    if (mode !== 'autoplay' || !canPlayVideo) return undefined;
    const el = containerRef.current;
    if (!el) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      setShouldLoad(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
          if (entry.isIntersecting) {
            setShouldLoad(true);
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mode, canPlayVideo]);

  // Autoplay mode: sync playback with viewport visibility & userPaused
  useEffect(() => {
    if (mode !== 'autoplay' || !canPlayVideo || !shouldLoad) return;
    const video = videoRef.current;
    if (!video) return;

    if (inView && !userPaused) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } else {
      video.pause();
    }
  }, [mode, canPlayVideo, shouldLoad, inView, userPaused]);

  // Hover mode handlers
  const handleEnter = () => {
    if (mode !== 'hover' || !canPlayVideo) return;
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
    setIsHovered(true);
    setShouldLoad(true);
    const video = videoRef.current;
    if (video) {
      if (!video.paused && video.readyState >= 2) {
        setIsPlaying(true);
      } else {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      }
    }
  };

  const handleLeave = () => {
    if (mode !== 'hover' || !canPlayVideo) return;
    setIsHovered(false);
    setIsPlaying(false);
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = setTimeout(() => {
      const video = videoRef.current;
      if (video) {
        video.pause();
        try {
          video.currentTime = 0;
        } catch {
          // Ignore seek errors before metadata is loaded
        }
      }
      resetTimerRef.current = null;
    }, 250);
  };

  const handleVideoLoadedData = () => {
    const video = videoRef.current;
    if (!video) return;
    const shouldPlayNow =
      mode === 'hover' ? isHovered : mode === 'autoplay' && inView && !userPaused;
    if (shouldPlayNow) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }
  };

  const handleTogglePlayPause = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShouldLoad(true);
    setUserPaused((prev) => !prev);
  };

  const showVideo =
    mode === 'hover'
      ? isHovered && isPlaying
      : (isPlaying && !userPaused) || (userPaused && hasRenderedFrame);

  return (
    <div
      ref={containerRef}
      onMouseEnter={mode === 'hover' ? handleEnter : undefined}
      onMouseLeave={mode === 'hover' ? handleLeave : undefined}
      onFocus={mode === 'hover' ? handleEnter : undefined}
      onBlur={mode === 'hover' ? handleLeave : undefined}
      className={`relative w-full h-full overflow-hidden ${className}`}
    >
      {/* Static WebP poster / LCP image */}
      <img
        src={image}
        alt={alt}
        width="1024"
        height="520"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`w-full h-full object-contain ${
          mode === 'hover'
            ? 'group-hover:scale-[1.02] transition-transform duration-500 will-change-transform'
            : ''
        }`}
      />

      {/* Lazy-mounted WebM VP9 preview video */}
      {shouldLoad && canPlayVideo && (
        <video
          ref={videoRef}
          src={previewVideo}
          muted
          loop
          playsInline
          autoPlay={mode === 'hover' ? isHovered : inView && !userPaused}
          preload="auto"
          aria-hidden="true"
          onLoadedData={handleVideoLoadedData}
          onPlaying={() => {
            setIsPlaying(true);
            setHasRenderedFrame(true);
          }}
          onPause={() => setIsPlaying(false)}
          onError={() => setHasError(true)}
          className={`absolute inset-0 w-full h-full object-contain transition-[opacity,transform] duration-300 pointer-events-none ${
            mode === 'hover' ? 'group-hover:scale-[1.02] will-change-transform' : ''
          } ${showVideo ? 'opacity-100' : 'opacity-0'}`}
        />
      )}

      {/* Hover mode subtle overlay & indicator badge */}
      {mode === 'hover' && (
        <>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 pointer-events-none" />
          {canPlayVideo && isHovered && (
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-black/85 dark:bg-white/90 text-white dark:text-black font-mono text-[10px] uppercase tracking-wider font-semibold shadow-sm pointer-events-none">
              {isPlaying ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-white dark:bg-black animate-pulse" />
                  {t('mediaPreview.preview')}
                </>
              ) : (
                t('mediaPreview.loading')
              )}
            </span>
          )}
        </>
      )}

      {/* Autoplay mode compact Play/Pause toggle */}
      {mode === 'autoplay' && canPlayVideo && (
        <button
          type="button"
          onClick={handleTogglePlayPause}
          aria-label={userPaused ? t('mediaPreview.playAria') : t('mediaPreview.pauseAria')}
          className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/80 hover:bg-black dark:bg-white/90 dark:hover:bg-white text-white dark:text-black border border-white/15 dark:border-black/15 font-mono text-[10px] sm:text-xs uppercase tracking-wider font-semibold transition-colors cursor-pointer backdrop-blur-sm"
        >
          {userPaused ? (
            <>
              <FiPlay className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>{t('mediaPreview.play')}</span>
            </>
          ) : (
            <>
              <FiPause className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span>{t('mediaPreview.pause')}</span>
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default ProjectMediaPreview;
