import Image from "next/image"
import type { Resume } from "@/types/resume"
import { DetailIcon, DownloadIcon, SocialIcon } from "./graphics/icons"
import { Portrait } from "./graphics/portrait"
import { Signature } from "./graphics/signature"

type SidebarProps = Pick<Resume, "name" | "role" | "bio" | "avatarSrc" | "signature" | "details" | "socials" | "email" | "cvUrl"> & {
  onCopyEmail: () => void
}

/** The profile card: sticky beside the page when it is wide, stacked on top when it is narrow. */
export function Sidebar({ name, role, bio, avatarSrc, signature, details, socials, email, cvUrl, onCopyEmail }: SidebarProps) {
  return (
    <aside className="spt-side" aria-label="Profile">
      <div className="spt-side-top">
        <div className="spt-avatar">{avatarSrc ? <Image src={avatarSrc} alt={name} width={76} height={76} /> : <Portrait />}</div>
        <div>
          <h2 className="spt-name spt-serif">{name}</h2>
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
              <DetailIcon icon={d.icon} />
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
                  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                    <SocialIcon icon={s.icon} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        )}
        <div className="spt-actions">
          <a className="spt-btn spt-btn-dark" href={cvUrl} download target="_blank" rel="noreferrer">
            <DownloadIcon />
            Download CV
          </a>
          <button type="button" className="spt-btn spt-btn-soft" onClick={onCopyEmail} aria-label={"Copy " + email} title={"Copy " + email}>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <SocialIcon icon="mail" />
            </svg>
          </button>
        </div>
      </div>
    </aside>
  )
}
