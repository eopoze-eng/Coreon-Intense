import { useState } from "react";

interface AutoVideoPlayerProps {
  youtubeId: string;
  muted?: boolean;
  title?: string;
}

export default function AutoVideoPlayer({ youtubeId, muted = false, title }: AutoVideoPlayerProps) {
  const [playing, setPlaying] = useState(false);

  const mutedParam = muted ? 1 : 0;
  const thumbnailUrl = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
  const src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=${mutedParam}&playsinline=1&rel=0&controls=1&modestbranding=1`;

  return (
    <div className="relative w-full rounded-xl overflow-hidden bg-black" style={{ aspectRatio: "9/16" }}>
      {!playing ? (
        <div className="relative w-full h-full cursor-pointer" onClick={() => setPlaying(true)}>
          <img
            src={thumbnailUrl}
            alt={title || "Vídeo"}
            className="w-full h-full object-cover"
            style={{ filter: "brightness(0.6)" }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <div className="w-16 h-16 bg-white bg-opacity-95 rounded-full flex items-center justify-center shadow-2xl">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="#dc2626">
                <polygon points="6,3 20,12 6,21" />
              </svg>
            </div>
            {title && (
              <span className="text-white text-xs font-semibold text-center px-4 opacity-90">{title}</span>
            )}
          </div>
        </div>
      ) : (
        <iframe
          src={src}
          className="w-full h-full"
          style={{ border: "none" }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title={title || "Vídeo"}
        />
      )}
    </div>
  );
}
