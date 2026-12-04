import type { Company, Role } from '@/types/resume';

/** Skill labels match whatever their case or surrounding spaces. */
export function sameSkill(a: string, b: string): boolean {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

export function roleUses(role: Role, skill: string): boolean {
  return (role.skills ?? []).some((s) => sameSkill(s, skill));
}

/** How many roles, across every company, list the skill. */
export function countRolesUsing(experience: Company[], skill: string): number {
  return experience.reduce((n, co) => n + co.roles.filter((r) => roleUses(r, skill)).length, 0);
}
