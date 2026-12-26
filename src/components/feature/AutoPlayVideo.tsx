import { useRef, useEffect, useState, useCallback } from 'react';

interface AutoPlayVideoProps {
  src: string;
  className?: string;
  aspectClass?: string;
  overlayClass?: string;
  label?: string;
  muted?: boolean;
  objectFitClass?: string;
  naturalFit?: boolean;
}

export default function AutoPlayVideo({
  src,
  className = '',
  aspectClass = 'aspect-video',
  overlayClass = '',
  label,
  muted = true,
  objectFitClass = 'object-cover',
  naturalFit = false,
}: AutoPlayVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const [natRatio, setNatRatio] = useState<string>('');

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.1, rootMargin: '200px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Reset state whenever the source changes, so a replaced file gets a fresh
  // chance to load and play.
  useEffect(() => {
    setErrored(false);
    setLoaded(false);
    setNatRatio('');
  }, [src]);

  // Write `muted` / `playsinline` as literal DOM attributes the instant the
  // element mounts — synchronously, before the browser evaluates autoplay.
  // React's `muted` prop only sets the JS property, never the attribute, and
  // mobile browsers read the attribute when deciding whether to autoplay.
  const setVideoRef = useCallback(
    (el: HTMLVideoElement | null) => {
      videoRef.current = el;
      if (!el) return;
      el.muted = muted;
      el.defaultMuted = muted;
      el.setAttribute('muted', '');
      el.setAttribute('playsinline', '');
      el.setAttribute('webkit-playsinline', '');
    },
    [muted]
  );

  // Once the clip scrolls into view, drive playback explicitly as a
  // belt-and-suspenders on top of the native `autoplay` attribute.
  useEffect(() => {
    if (!inView) return;

    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;

    const attemptPlay = () => {
      if (cancelled) return;
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
    };

    const onLoadedMetadata = () => {
      if (video.videoWidth && video.videoHeight) {
        setNatRatio(`${video.videoWidth} / ${video.videoHeight}`);
      }
      setLoaded(true);
      attemptPlay();
    };

    const onCanPlay = () => {
      setLoaded(true);
      attemptPlay();
    };

    const onLoadedData = () => {
      setLoaded(true);
      attemptPlay();
    };

    const onPlaying = () => {
      setLoaded(true);
    };

    const onError = () => {
      setErrored(true);
    };

    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('loadeddata', onLoadedData);
    video.addEventListener('canplay', onCanPlay);
    video.addEventListener('playing', onPlaying);
    video.addEventListener('error', onError);

    // Kick off immediately, then again a beat later in case the element wasn't
    // fully ready on the first attempt.
    attemptPlay();
    const retry = setTimeout(attemptPlay, 400);

    return () => {
      cancelled = true;
      clearTimeout(retry);
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('loadeddata', onLoadedData);
      video.removeEventListener('canplay', onCanPlay);
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('error', onError);
    };
  }, [inView, src]);

  const containerStyle = naturalFit && natRatio ? { aspectRatio: natRatio } : undefined;

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${naturalFit ? 'w-full' : aspectClass} ${className}`}
      style={containerStyle}
    >
      {inView && (
        <video
          key={src}
          ref={setVideoRef}
          src={src}
          autoPlay
          muted={muted}
          playsInline
          loop
          preload="auto"
          className={`${naturalFit ? 'relative w-full h-full' : 'absolute inset-0'} w-full h-full ${objectFitClass}`}
        />
      )}

      {inView && !loaded && !errored && (
        <div className="absolute inset-0 bg-background-900 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-primary-500/40 border-t-primary-500 rounded-full animate-spin" />
        </div>
      )}

      {errored && (
        <div className="absolute inset-0 bg-background-900 flex items-center justify-center">
          <div className="text-center px-4">
            <i className="ri-video-off-line text-foreground-500 w-8 h-8 flex items-center justify-center mx-auto mb-2"></i>
            <span className="text-[10px] tracking-[0.2em] uppercase text-foreground-500">
              Video unavailable
            </span>
          </div>
        </div>
      )}

      {overlayClass && <div className={`absolute inset-0 pointer-events-none ${overlayClass}`} />}

      {label && (
        <div className="absolute top-4 right-4 bg-background-950/80 backdrop-blur-sm text-primary-400 px-3 py-1.5 text-[10px] font-oswald tracking-[0.3em] uppercase z-10">
          {label}
        </div>
      )}
    </div>
  );
}