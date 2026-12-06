'use client';

// The portfolio page: a quiet paper page with a sticky profile sidebar and a
// reading column of Hero, About, Experience, Projects, Education, Skills and
// Contact. This file is the shell. It lays the pieces out and owns only what
// they share: the scroll container, the highlighted skill, the contact sheet
// and the toast. Each piece is its own file beside this one, the drawings are
// in ./graphics, and the styles for all of it are in ./styles, listed by portfolio.css.
import * as React from 'react';
import { sameSkill } from '@/lib/skills';
import { useLater } from '@/hooks/use-later';
import type { Resume } from '@/types/resume';
import { useToast } from '@/hooks/use-toast';
import '@/components/portfolio/portfolio.css';
import { useInView } from '@/hooks/use-in-view';
import { Toast } from '@/components/portfolio/toast';
import { useScrollSpy } from '@/hooks/use-scroll-spy';
import { Sidebar } from '@/components/portfolio/sidebar';
import { Hero } from '@/components/portfolio/sections/hero';
import { About } from '@/components/portfolio/sections/about';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { Skills } from '@/components/portfolio/sections/skills';
import { Contact } from '@/components/portfolio/sections/contact';
import { Projects } from '@/components/portfolio/sections/projects';
import { ContactDialog } from '@/components/portfolio/contact-dialog';
import { Education } from '@/components/portfolio/sections/education';
import { Experience } from '@/components/portfolio/sections/experience';
import { SectionNav, type NavItem } from '@/components/portfolio/section-nav';

/** The sections the nav links to. Each key is also that section's element id. */
type SectionKey = 'about' | 'experience' | 'projects' | 'education' | 'skills';

const SECTIONS: NavItem<SectionKey>[] = [
  { key: 'about', label: 'About' },
  { key: 'experience', label: 'Experience' },
  { key: 'projects', label: 'Projects' },
  { key: 'education', label: 'Education' },
  { key: 'skills', label: 'Skills' }
];

/** Each section's id is also its link: /#projects opens the page at Projects. */
type Anchor = SectionKey | 'contact';

/** Where to scroll the container so the section's heading sits just clear of the sticky nav. */
function sectionTop(scroller: HTMLElement, id: string): number | null {
  const el = document.getElementById(id);
  if (!el || el.tagName !== 'SECTION' || !scroller.contains(el)) return null;
  return Math.max(0, el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - 56);
}

/** Puts the section in the address bar (or clears it), so the link can be copied and shared. */
function showInAddress(id: Anchor | null) {
  history.replaceState(null, '', id ? '#' + id : location.pathname + location.search);
}

export default function Portfolio(resume: Resume) {
  const { email, about, keySkills, experience, projects, education, skills } = resume;

  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const avatarRef = React.useRef<HTMLDivElement | null>(null);
  // once the sidebar picture has scrolled away, the nav carries the photo
  const avatarInView = useInView(avatarRef);
  const openerRef = React.useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const later = useLater();
  const { toast, say } = useToast();
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [focusSkill, setFocusSkill] = React.useState<string | null>(null);

  // A section with nothing to show is left out of the page and of the nav.
  const shown: Record<SectionKey, boolean> = {
    about: about.length > 0 || keySkills.length > 0,
    experience: experience.length > 0,
    projects: projects.length > 0,
    education: education.length > 0,
    skills: skills.length > 0
  };
  const navItems = SECTIONS.filter((s) => shown[s.key]);
  const { active, stuck } = useScrollSpy(
    scrollRef,
    navItems.map((s) => s.key)
  );

  // The page scrolls inside its own container, so these scroll that, not the window.
  const scrollTo = (top: number) => {
    scrollRef.current?.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' });
  };

  const goToSection = (id: Anchor) => {
    const top = scrollRef.current && sectionTop(scrollRef.current, id);
    if (top == null) return;
    scrollTo(top);
    showInAddress(id);
  };

  const goToTop = () => {
    scrollTo(0);
    showInAddress(null);
  };

  // Arriving at /#projects, or changing the # by hand, lands on that section at once.
  React.useEffect(() => {
    const follow = () => {
      const scroller = scrollRef.current;
      const top = scroller && sectionTop(scroller, decodeURIComponent(location.hash.slice(1)));
      if (top != null) scroller?.scrollTo({ top });
    };
    follow();
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, []);

  // Picking the highlighted skill again clears it.
  const pickSkill = (skill: string, jump: boolean) => {
    const next = focusSkill && sameSkill(focusSkill, skill) ? null : skill;
    setFocusSkill(next);
    if (next && jump) later(() => goToSection('experience'), 60);
  };

  const copyEmail = () => {
    const copied = () => say('Copied ' + email);
    // without clipboard access, at least show the address
    const failed = () => say(email);
    try {
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(email).then(copied, failed);
      else failed();
    } catch {
      failed();
    }
  };

  // The contact sheet hands focus back to whichever button opened it.
  const openDialog = (e: React.MouseEvent<HTMLElement>) => {
    openerRef.current = e.currentTarget;
    setDialogOpen(true);
  };

  const closeDialog = React.useCallback(() => {
    setDialogOpen(false);
    openerRef.current?.focus();
  }, []);

  return (
    <div className="spt-root" data-motion={reduced === false ? 'on' : 'off'}>
      <div className="spt-scroll" ref={scrollRef} aria-hidden={dialogOpen || undefined}>
        <div className="spt-grid">
          <Sidebar
            email={email}
            bio={resume.bio}
            name={resume.name}
            role={resume.role}
            cvUrl={resume.cvUrl}
            avatarRef={avatarRef}
            onCopyEmail={copyEmail}
            socials={resume.socials}
            details={resume.details}
            avatarSrc={resume.avatarSrc}
            signature={resume.signature}
          />

          <div className="spt-main">
            <SectionNav
              stuck={stuck}
              onTop={goToTop}
              active={active}
              items={navItems}
              onContact={openDialog}
              onNavigate={goToSection}
              photoSrc={avatarInView ? undefined : resume.avatarSrc}
            />

            <main className="spt-col">
              <Hero
                companies={experience}
                quips={resume.heroQuips}
                tagline={resume.tagline}
                headline={resume.headline}
                onViewExperience={() => goToSection('experience')}
              />
              {shown.about && (
                <About id="about" paragraphs={about} keySkills={keySkills} experience={experience} focusSkill={focusSkill} onPickSkill={pickSkill} />
              )}

              {shown.experience && (
                <Experience
                  id="experience"
                  experience={experience}
                  focusSkill={focusSkill}
                  onPickSkill={pickSkill}
                  onClearSkill={() => setFocusSkill(null)}
                />
              )}

              {shown.projects && <Projects id="projects" projects={projects} />}
              {shown.education && <Education id="education" education={education} />}
              {shown.skills && <Skills id="skills" skills={skills} />}
              <Contact
                id="contact"
                email={email}
                city={resume.city}
                name={resume.name}
                onContact={openDialog}
                onCopyEmail={copyEmail}
                text={resume.contactText}
                timeZone={resume.timeZone}
                title={resume.contactTitle}
              />
            </main>
          </div>
        </div>
      </div>

      {dialogOpen && <ContactDialog email={email} onClose={closeDialog} onCopyEmail={copyEmail} />}
      <Toast toast={toast} />
    </div>
  );
}
