import { useEffect, useRef } from "react";

interface AudioPlayerProps {
  enabled: boolean;
  src?: string;
}

export default function AudioPlayer({ enabled, src }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!audioRef.current) return;

    if (enabled) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.log("Audio play prevented:", error);
        });
      }
    } else {
      audioRef.current.pause();
    }
  }, [enabled]);

  // Default to a silent/placeholder audio if no src provided
  // User can replace with their own ambient audio file
  const audioSrc = src || "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";

  return (
    <audio
      ref={audioRef}
      loop
      preload="auto"
      src={audioSrc}
      className="hidden"
    >
      <track kind="captions" />
    </audio>
  );
}
