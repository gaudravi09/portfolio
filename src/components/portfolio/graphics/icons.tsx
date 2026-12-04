import type { DetailIconName, SocialIconName } from "@/types/resume"

/** A 14px line icon for the sidebar's detail rows. */
export function DetailIcon({ icon }: { icon: DetailIconName }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.2, strokeLinecap: "round", strokeLinejoin: "round" } as const
  return (
    <svg className="spt-ico" viewBox="0 0 14 14" width="14" height="14" aria-hidden="true">
      {icon === "pin" && (
        <g {...p}>
          <path d="M7 12.6s4.4-3.8 4.4-7a4.4 4.4 0 0 0-8.8 0c0 3.2 4.4 7 4.4 7Z" />
          <circle cx="7" cy="5.6" r="1.5" />
        </g>
      )}
      {icon === "briefcase" && (
        <g {...p}>
          <rect x="1.8" y="4.3" width="10.4" height="7.6" rx="1.5" />
          <path d="M5 4.3V3a.8.8 0 0 1 .8-.8h2.4A.8.8 0 0 1 9 3v1.3M1.8 7.8h10.4" />
        </g>
      )}
      {icon === "spark" && <path d="M7 1.5c.5 3 2 4.5 5.5 5.5C9 8 7.5 9.5 7 12.5 6.5 9.5 5 8 1.5 7 5 6 6.5 4.5 7 1.5Z" {...p} />}
    </svg>
  )
}

/** The drawing only: wrap it in an <svg> with a 16 by 16 viewBox. */
export function SocialIcon({ icon }: { icon: SocialIconName }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.25, strokeLinecap: "round", strokeLinejoin: "round" } as const
  switch (icon) {
    case "linkedin":
      return (
        <g {...p}>
          <rect x="2" y="2" width="12" height="12" rx="2.4" />
          <path d="M5.2 7.2v3.8M7.8 11V7.2m0 1.6c0-1.4 3-2.2 3 .2V11" />
          <circle cx="5.2" cy="5.1" r=".5" fill="currentColor" />
        </g>
      )
    case "github":
      return (
        <g {...p}>
          <path d="M6 13.6c-3.2-.9-4-3.2-4-5.4C2 4.8 4.7 2.4 8 2.4s6 2.4 6 5.8c0 2.2-.8 4.5-4 5.4" />
          <path d="M6 13.6v-2c0-.8.3-1.3.8-1.6-2-.2-3-1-3-3 0-.6.2-1.1.6-1.6l-.1-1.5 1.4.6a5.6 5.6 0 0 1 2.6 0l1.4-.6-.1 1.5c.4.5.6 1 .6 1.6 0 2-1 2.8-3 3 .5.3.8.8.8 1.6v2" />
        </g>
      )
    case "stackoverflow":
      return (
        <g {...p}>
          <path d="M3.2 9.8v3.8h8.2V9.8" />
          <path d="M5.4 11.5h3.8M5.6 9.3l3.7.6M6.4 7.1l3.4 1.6M7.9 5.1l2.8 2.5M9.9 3.7l1.9 3.2" />
        </g>
      )
    case "mail":
      return (
        <g {...p}>
          <rect x="1.8" y="3.4" width="12.4" height="9.2" rx="1.6" />
          <path d="m2.4 4.4 5.6 4.2 5.6-4.2" />
        </g>
      )
  }
}

export function DownloadIcon() {
  return (
    <svg className="spt-dl" viewBox="0 0 14 14" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 2v7M4 6.4 7 9.4l3-3M2.4 11.8h9.2" />
    </svg>
  )
}
