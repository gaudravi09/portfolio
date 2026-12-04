import type { Resume } from '@/types/resume';

/** The whole resume as Markdown, in the llms.txt layout: a title, a one-line summary, then sections. */
export function llmsText(resume: Resume, siteUrl: string): string {
  const lines: string[] = [];
  const add = (...more: string[]) => lines.push(...more);
  const bullets = (items: string[] = []) => items.map((item) => '- ' + item);

  add('# ' + resume.name, '', '> ' + resume.role + '. ' + resume.bio, '');
  add('- Website: ' + siteUrl);
  add('- Email: ' + resume.email);
  add('- Location: ' + resume.city);
  for (const social of resume.socials) add('- ' + social.label + ': ' + social.href);
  add('- Resume (PDF): ' + new URL(resume.cvUrl, siteUrl).href, '');

  if (resume.about.length > 0) add('## About', '', ...resume.about.flatMap((paragraph) => [paragraph, '']));

  if (resume.experience.length > 0) {
    add('## Experience', '');
    for (const company of resume.experience) {
      for (const role of company.roles) {
        add('### ' + role.title + ', ' + company.company + ' (' + role.start + ' to ' + role.end + ')', '');
        if (role.client) add('Client: ' + role.client.name + (role.client.href ? ' (' + role.client.href + ')' : ''), '');
        if (role.summary) add(role.summary, '');
        if (role.highlights?.length) add(...bullets(role.highlights), '');
        if (role.skills?.length) add('Skills: ' + role.skills.join(', '), '');
      }
    }
  }

  if (resume.projects.length > 0) {
    add('## Projects', '');
    for (const project of resume.projects) {
      add('### ' + project.name + ' (' + project.kind + ')', '');
      if (project.links?.length) add(...project.links.map((link) => '- ' + link.label + ': ' + link.href), '');
      if (project.highlights?.length) add(...bullets(project.highlights), '');
      if (project.tech?.length) add('Tech: ' + project.tech.join(', '), '');
    }
  }

  if (resume.education.length > 0) {
    add('## Education', '');
    add(...resume.education.map((school) => '- ' + school.degree + ', ' + school.school + ' (' + school.start + ' to ' + school.end + ')'), '');
  }

  if (resume.skills.length > 0) {
    add('## Skills', '');
    add(...resume.skills.map((group) => '- ' + group.name + ': ' + group.items.join(', ')), '');
  }

  return lines.join('\n').trimEnd() + '\n';
}
