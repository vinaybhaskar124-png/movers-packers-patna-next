/** Geographic coordinates for GEO schema & local SEO targeting */
export const PATNA_CENTER = { latitude: 25.6093, longitude: 85.1376 };

export const areaCoordinates: Record<string, { latitude: number; longitude: number }> = {
  "boring-road": { latitude: 25.6121, longitude: 85.1234 },
  kankarbagh: { latitude: 25.5982, longitude: 85.1456 },
  "rajendra-nagar": { latitude: 25.6156, longitude: 85.1312 },
  "bailey-road": { latitude: 25.6089, longitude: 85.1189 },
  danapur: { latitude: 25.6398, longitude: 85.0456 },
  "ashiana-nagar": { latitude: 25.5789, longitude: 85.1123 },
  "phulwari-sharif": { latitude: 25.5912, longitude: 85.0789 },
  gaya: { latitude: 24.7955, longitude: 85.0002 },
  muzaffarpur: { latitude: 26.1209, longitude: 85.3647 },
  bhagalpur: { latitude: 25.2425, longitude: 86.9842 },
  darbhanga: { latitude: 26.1542, longitude: 85.8918 },
  hajipur: { latitude: 25.6854, longitude: 85.2098 },
};

export function getAreaCoordinates(slug: string) {
  return areaCoordinates[slug] ?? PATNA_CENTER;
}

export function getGeoMeta(areaName?: string) {
  return {
    "geo.region": "IN-BR",
    "geo.placename": areaName ? `${areaName}, Patna, Bihar` : "Patna, Bihar",
    "geo.position": `${PATNA_CENTER.latitude};${PATNA_CENTER.longitude}`,
    ICBM: `${PATNA_CENTER.latitude}, ${PATNA_CENTER.longitude}`,
  };
}
