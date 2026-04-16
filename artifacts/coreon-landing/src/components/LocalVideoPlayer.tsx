interface LocalVideoPlayerProps {
  src: string;
  className?: string;
}

export default function LocalVideoPlayer({ src, className }: LocalVideoPlayerProps) {
  return (
    <video
      src={src}
      controls
      playsInline
      preload="metadata"
      className={className}
      style={{ aspectRatio: "9/16", objectFit: "cover", display: "block" }}
    />
  );
}
