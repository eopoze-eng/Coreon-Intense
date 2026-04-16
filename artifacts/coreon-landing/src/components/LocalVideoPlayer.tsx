import { useEffect, useRef } from "react";

interface LocalVideoPlayerProps {
  src: string;
  className?: string;
}

export default function LocalVideoPlayer({ src, className }: LocalVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      controls
      playsInline
      muted
      loop
      className={className}
      style={{ aspectRatio: "9/16", objectFit: "cover" }}
    />
  );
}
