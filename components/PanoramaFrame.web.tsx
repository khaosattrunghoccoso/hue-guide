import type { PanoramaFrameProps } from "./PanoramaFrame";

export const canEmbedPanorama = true;

/** Mounted only after a tap, so nothing is requested from Google before then. */
export function PanoramaFrame({ url, title, height }: PanoramaFrameProps) {
  return (
    <iframe
      src={url}
      title={title}
      allowFullScreen
      allow="autoplay; fullscreen; accelerometer; gyroscope"
      referrerPolicy="strict-origin-when-cross-origin"
      style={{ display: "block", width: "100%", height, border: 0 }}
    />
  );
}
