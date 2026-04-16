import { useRef, useState, useEffect } from "react";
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

  const handleScroll = () => {
    if (!containerRef.current) return;
    const scrollLeft = containerRef.current.scrollLeft;
    const width = containerRef.current.clientWidth;
    const index = Math.round(scrollLeft / width);
    setActiveIndex(index);
  };

  const scrollTo = (index: number) => {
    if (!containerRef.current) return;
    containerRef.current.scrollTo({ left: index * containerRef.current.clientWidth, behavior: "smooth" });
    setActiveIndex(index);
  };

  return (
    <div className="w-full">
      <div
        ref={containerRef}
        className="flex carousel-container w-full"
        onScroll={handleScroll}
      >
        {videos.map((v, i) => (
          <div
            key={i}
            className="carousel-slide w-full"
            style={{ minWidth: "100%" }}
          >
            <div className="flex justify-center px-4">
              <div style={{ width: "min(320px, 85vw)" }}>
                <VideoPlayer
                  youtubeId={v.youtubeId}
                  muted={v.muted}
                  autoplayOnVisible={true}
                  title={v.title}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {videos.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              i === activeIndex ? "bg-red-600 scale-125" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
