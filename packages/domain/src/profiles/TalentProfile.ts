export type TalentProfile = {
  userId: string;
  displayName: string;
  city: string;
  roles: string[];
  dayRateInr: number;
  radiusKm: number;
  bio?: string;
  experienceYears: number;
};

export function validateTalentProfile(p: Partial<TalentProfile>): TalentProfile {
  const displayName = p.displayName?.trim();
  const city = p.city?.trim();
  const roles = p.roles ?? [];
  if (!p.userId || !displayName || !city) throw new Error('talent_profile_incomplete');
  if (roles.length < 1) throw new Error('talent_role_required');
  if (typeof p.dayRateInr !== 'number' || p.dayRateInr < 0) throw new Error('invalid_day_rate');
  if (typeof p.radiusKm !== 'number' || p.radiusKm <= 0) throw new Error('invalid_radius');
  return {
    userId: p.userId,
    displayName,
    city,
    roles,
    dayRateInr: p.dayRateInr,
    radiusKm: p.radiusKm,
    bio: p.bio,
    experienceYears: p.experienceYears ?? 0,
  };
}
