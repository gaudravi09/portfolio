import Image from 'next/image';
import type * as React from 'react';
import { Icon } from '@/components/icons';
import type { Resume } from '@/types/resume';
import { Portrait } from '@/components/portfolio/graphics/portrait';
import { Signature } from '@/components/portfolio/graphics/signature';

type SidebarProps = Pick<Resume, 'name' | 'role' | 'bio' | 'avatarSrc' | 'signature' | 'details' | 'socials' | 'email' | 'cvUrl'> & {
  /** Put on the picture, so the page can tell when it has scrolled out of view. */
  avatarRef: React.RefObject<HTMLDivElement | null>;
  onCopyEmail: () => void;
};

/** The profile card: sticky beside the page when it is wide, stacked on top when it is narrow. */
export function Sidebar({ name, role, bio, avatarSrc, signature, details, socials, email, cvUrl, avatarRef, onCopyEmail }: SidebarProps) {
  return (
    <aside className="spt-side" aria-label="Profile">
      <div className="spt-side-top">
        <div className="spt-avatar" ref={avatarRef}>
          {avatarSrc ? <Image src={avatarSrc} alt={name} width={76} height={76} /> : <Portrait />}
        </div>

        <div>
          <h1 className="spt-name spt-serif">{name}</h1>
          <p className="spt-role">{role}</p>
        </div>
      </div>

      <p className="spt-bio">{bio}</p>
      {signature && <Signature name={name} art={signature} />}

      <hr className="spt-rule" />
      {details.length > 0 && (
        <ul className="spt-details">
          {details.map((d, i) => (
            <li key={i}>
              <Icon name={d.icon} className="spt-ico" />
              {d.label}
            </li>
          ))}
        </ul>
      )}

      <div className="spt-side-foot">
        {socials.length > 0 && (
          <ul className="spt-socials">
            {socials.map((s, i) => (
              <li key={i}>
                <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}>
                  <Icon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        )}

        <div className="spt-actions">
          <a className="spt-btn spt-btn-dark" href={cvUrl} download target="_blank" rel="noreferrer">
            <Icon name="download" className="spt-dl" />
            Download CV
          </a>

          <button type="button" className="spt-btn spt-btn-soft" onClick={onCopyEmail} aria-label={'Copy ' + email} title={'Copy ' + email}>
            <Icon name="mail" size={20} />
          </button>
        </div>
      </div>
    </aside>
  );
}
