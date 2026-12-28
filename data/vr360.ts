/**
 * Links out to the matching scene in VR360's virtual tour of Huế.
 *
 * Link only. VR360's terms require written permission to reproduce their
 * content, so do not embed the tour or copy its images without it.
 * Each scene was opened and matched to its stop by eye on 28 December 2026.
 */
const TOUR = "https://vr360.com.vn/projects/hue-tourist/";

const scenes: Record<string, string> = {
  "dai-noi-hue.ngo-mon": "node33",
  "dai-noi-hue.cau-trung-dao": "node49",
  "dai-noi-hue.dien-thai-hoa": "node26",
  "dai-noi-hue.dien-kien-trung": "node24",
  "dai-noi-hue.the-mieu": "node44",
  "dai-noi-hue.hien-lam-cac-cuu-dinh": "node13",
  "dai-noi-hue.cung-dien-tho": "node10",
};

export function getTourUrl(stopId: string): string | undefined {
  const scene = scenes[stopId];
  return scene ? `${TOUR}#${scene}` : undefined;
}
