import { useEffect, useRef, useState } from "react";

interface AutoVideoPlayerProps {
  youtubeId: string;
  muted?: boolean;
  title?: string;
}

export default function AutoVideoPlayer({ youtubeId, muted = false, title }: AutoVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.4 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  const mutedParam = muted ? 1 : 0;
  const thumbnailUrl = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
  const activeSrc = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=${mutedParam}&playsinline=1&rel=0&controls=1&modestbranding=1&loop=1&playlist=${youtubeId}`;
  const pausedSrc = `https://www.youtube.com/embed/${youtubeId}?autoplay=0&mute=${mutedParam}&playsinline=1&rel=0&controls=0&modestbranding=1`;

  return (
    <div ref={containerRef} className="relative w-full rounded-xl overflow-hidden" style={{ aspectRatio: "9/16" }}>
      {!hasStarted ? (
        <div
          className="relative w-full h-full cursor-pointer bg-black"
          onClick={() => setHasStarted(true)}
        >
          <img
            src={thumbnailUrl}
            alt={title || "Video"}
            className="w-full h-full object-cover"
            style={{ filter: "brightness(0.65)" }}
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
          src={isVisible ? activeSrc : pausedSrc}
          className="w-full h-full"
          style={{ border: "none" }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title={title || "Video"}
        />
      )}
    </div>
  );
}
