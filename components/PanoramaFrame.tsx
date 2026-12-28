export interface PanoramaFrameProps {
  url: string;
  title: string;
  height: number | "100%";
}

/** Native builds have no iframe. The stop screen opens Google Maps instead. */
export const canEmbedPanorama = false;

export function PanoramaFrame(_props: PanoramaFrameProps) {
  return null;
}
