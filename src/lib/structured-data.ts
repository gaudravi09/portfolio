import type { Resume } from '@/types/resume';

/**
 * The page described for search engines in schema.org terms: a profile page
 * about one person, with their job, employer, school, skills and other profiles.
 */
export function profileJsonLd(resume: Resume, siteUrl: string) {
  const current = resume.experience.find((company) => company.roles.some((role) => role.end === 'Present'));
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: siteUrl,
    name: resume.name + ' | ' + resume.role,
    mainEntity: {
      '@type': 'Person',
      name: resume.name,
      jobTitle: resume.role,
      description: resume.bio,
      url: siteUrl,
      image: resume.avatarSrc ? new URL(resume.avatarSrc, siteUrl).href : undefined,
      address: { '@type': 'PostalAddress', addressLocality: resume.city },
      worksFor: current ? { '@type': 'Organization', name: current.company } : undefined,
      alumniOf: resume.education.map((school) => ({ '@type': 'CollegeOrUniversity', name: school.school })),
      knowsAbout: resume.keySkills,
      sameAs: resume.socials.map((social) => social.href)
    }
  };
}
