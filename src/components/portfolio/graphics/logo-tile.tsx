import type { GlyphName, Logo } from "@/types/resume"

function Glyph({ glyph }: { glyph: GlyphName }) {
  const s = { fill: "none", stroke: "#fff", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const
  switch (glyph) {
    case "cap":
      return (
        <g {...s}>
          <path d="M1.8 8 10 4l8.2 4L10 12Z" fill="#fff" />
          <path d="M5.4 9.9v3.6c2.6 2 6.6 2 9.2 0V9.9M18.2 8v4.4" />
        </g>
      )
    case "cube":
      return <path d="M10 3 16.5 6.6v6.8L10 17l-6.5-3.6V6.6ZM3.5 6.6 10 10.2l6.5-3.6M10 10.2V17" {...s} />
  }
}

/** A company, project or school mark: a coloured tile with a glyph or letters. */
export function LogoTile({ logo, name, size = 22, round = false }: { logo?: Logo; name: string; size?: number; round?: boolean }) {
  const color = logo?.color ?? "#6b6b6b"
  const text = logo?.text ?? (logo?.glyph ? "" : name.trim().charAt(0).toUpperCase())
  return (
    <span className={"spt-logo" + (round ? " is-round" : "")} style={{ width: size, height: size, background: color, color }} aria-hidden="true">
      {text ? (
        <b>{text}</b>
      ) : (
        <svg viewBox="0 0 20 20" width={size * 0.66} height={size * 0.66}>
          <Glyph glyph={logo?.glyph ?? "cube"} />
        </svg>
      )}
    </span>
  )
}
