export type StudioProfile = {
  userId: string;
  name: string;
  city: string;
  logoPath?: string;
  about?: string;
  typicalEvents: string[];
};

export function validateStudioProfile(p: Partial<StudioProfile>): StudioProfile {
  const name = p.name?.trim();
  const city = p.city?.trim();
  if (!p.userId || !name || !city) throw new Error('studio_profile_incomplete');
  return {
    userId: p.userId,
    name,
    city,
    logoPath: p.logoPath,
    about: p.about,
    typicalEvents: p.typicalEvents ?? [],
  };
}
