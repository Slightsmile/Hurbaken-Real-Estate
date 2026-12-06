/**
 * Central registry of the Unsplash photography used across the site.
 * All photos are royalty-free (Unsplash license) and verified to be live.
 */
export function unsplashUrl(id: string, width: number, height?: number): string {
  const params = new URLSearchParams({
    q: "75",
    auto: "format",
    fit: "crop",
    w: String(width),
  });
  if (height) params.set("h", String(height));
  return `https://images.unsplash.com/${id}?${params.toString()}`;
}

export const photos = {
  heroApartments: "photo-1545324418-cc1a3fa10c00",
  staircaseGold: "photo-1502005229762-cf1b2da7c5d6",
  apartmentsInterior: "photo-1522708323590-d24dbb6b0267",
  multiFamilyTower: "photo-1459767129954-1b1c1f9b9ace",
  portfolioAerial: "photo-1524813686514-a57563d77965",
  mixedUseBlock: "photo-1515263487990-61b07816b324",
  terracedHouses: "photo-1430285561322-7808604715df",
  residentialStreet: "photo-1449844908441-8829872d2607",
} as const;

export type PhotoKey = keyof typeof photos;
