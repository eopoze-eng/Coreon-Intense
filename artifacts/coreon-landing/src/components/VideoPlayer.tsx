import { useEffect, useRef, useState } from "react";

interface VideoPlayerProps {
  youtubeId: string;
  muted?: boolean;
  autoplayOnVisible?: boolean;
  title?: string;
}

export default function VideoPlayer({ youtubeId, muted = true, autoplayOnVisible = true, title }: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [started, setStarted] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (isVisible && autoplayOnVisible && !started) {
      const timer = setTimeout(() => {
        setStarted(true);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isVisible, autoplayOnVisible, started]);

  const mutedParam = muted ? 1 : 0;
  const src = started
    ? `https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=${mutedParam}&playsinline=1&rel=0&controls=1&modestbranding=1&loop=1&playlist=${youtubeId}`
    : `https://www.youtube.com/embed/${youtubeId}?autoplay=0&mute=${mutedParam}&playsinline=1&rel=0&controls=0&modestbranding=1`;

  const thumbnailUrl = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

  return (
    <div ref={containerRef} className="relative w-full" style={{ aspectRatio: "9/16" }}>
      {!started ? (
        <div
          className="relative w-full h-full cursor-pointer bg-black rounded-xl overflow-hidden"
          onClick={() => setStarted(true)}
          style={{ aspectRatio: "9/16" }}
        >
          <img
            src={thumbnailUrl}
            alt={title || "Video"}
            className="w-full h-full object-cover"
            style={{ filter: "brightness(0.7)" }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center shadow-xl">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="#dc2626">
                <polygon points="5,3 19,12 5,21" />
              </svg>
            </div>
          </div>
        </div>
      ) : (
        <iframe
          ref={iframeRef}
          src={src}
          className="w-full h-full rounded-xl"
          style={{ border: "none", aspectRatio: "9/16" }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title={title || "Video"}
        />
      )}
    </div>
  );
}
