import { useRef, useState, useEffect, useCallback } from "react";
import VideoPlayer from "./VideoPlayer";

interface CarouselVideo {
  youtubeId: string;
  muted: boolean;
  title?: string;
}

interface VideoCarouselProps {
  videos: CarouselVideo[];
}

export default function VideoCarousel({ videos }: VideoCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;
    const { scrollLeft, clientWidth } = containerRef.current;
    const index = Math.round(scrollLeft / clientWidth);
    setActiveIndex(Math.max(0, Math.min(index, videos.length - 1)));
  }, [videos.length]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollTo = (index: number) => {
    if (!containerRef.current) return;
    const width = containerRef.current.clientWidth;
    containerRef.current.scrollTo({ left: index * width, behavior: "smooth" });
    setActiveIndex(index);
  };

  const prev = () => scrollTo(Math.max(0, activeIndex - 1));
  const next = () => scrollTo(Math.min(videos.length - 1, activeIndex + 1));

  return (
    <div className="w-full select-none">
      {/* Carousel track */}
      <div className="relative">
        <div
          ref={containerRef}
          className="flex overflow-x-auto"
          style={{
            scrollSnapType: "x mandatory",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {videos.map((v, i) => (
            <div
              key={i}
              style={{
                minWidth: "100%",
                scrollSnapAlign: "start",
                flexShrink: 0,
              }}
            >
              <div className="flex justify-center px-4">
                <div style={{ width: "min(300px, 82vw)" }}>
                  <VideoPlayer
                    youtubeId={v.youtubeId}
                    muted={v.muted}
                    title={v.title}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Arrow buttons */}
        {activeIndex > 0 && (
          <button
            onClick={prev}
            className="absolute left-1 top-1/2 -translate-y-1/2 w-9 h-9 bg-white bg-opacity-90 rounded-full shadow-lg flex items-center justify-center z-10 border border-gray-200"
            aria-label="Anterior"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        )}
        {activeIndex < videos.length - 1 && (
          <button
            onClick={next}
            className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 bg-white bg-opacity-90 rounded-full shadow-lg flex items-center justify-center z-10 border border-gray-200"
            aria-label="Próximo"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {videos.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className="transition-all"
            style={{
              width: i === activeIndex ? 24 : 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: i === activeIndex ? "#dc2626" : "#d1d5db",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
            aria-label={`Vídeo ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
