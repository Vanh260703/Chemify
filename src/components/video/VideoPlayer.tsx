"use client";

import { useEffect, useRef } from "react";
import Hls from "hls.js";

export default function VideoPlayer({
  src,
  startAt = 0,
  onSavePosition,
  onReachComplete,
}: {
  src: string;
  startAt?: number;
  onSavePosition?: (sec: number) => void;
  onReachComplete?: (sec: number) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const completedRef = useRef(false);
  const lastSaveRef = useRef(0);

  // Nạp nguồn HLS (Safari phát native, trình duyệt khác dùng hls.js)
  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    let hls: Hls | null = null;
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
    } else if (Hls.isSupported()) {
      hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
    } else {
      video.src = src;
    }

    const seekStart = () => {
      if (startAt > 0 && startAt < (video.duration || Infinity)) video.currentTime = startAt;
    };
    video.addEventListener("loadedmetadata", seekStart);
    return () => {
      video.removeEventListener("loadedmetadata", seekStart);
      hls?.destroy();
    };
  }, [src, startAt]);

  // Theo dõi tiến độ: lưu vị trí định kỳ + chốt khi đạt 80%
  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const onTime = () => {
      if (!video.duration) return;
      const pos = Math.floor(video.currentTime);

      if (video.currentTime / video.duration >= 0.8 && !completedRef.current) {
        completedRef.current = true;
        onReachComplete?.(pos);
      }
      const now = Date.now();
      if (now - lastSaveRef.current > 20000) {
        lastSaveRef.current = now;
        onSavePosition?.(pos);
      }
    };
    const onPause = () => onSavePosition?.(Math.floor(video.currentTime));

    video.addEventListener("timeupdate", onTime);
    video.addEventListener("pause", onPause);
    return () => {
      video.removeEventListener("timeupdate", onTime);
      video.removeEventListener("pause", onPause);
    };
  }, [onSavePosition, onReachComplete]);

  return <video ref={ref} controls playsInline className="aspect-video w-full bg-black" />;
}
