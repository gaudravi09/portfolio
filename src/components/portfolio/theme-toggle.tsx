// The page is dark when <html> has the `dark` class. The root layout sets it
// before first paint from the choice saved here, or else from the system theme.
function flipTheme() {
  const dark = document.documentElement.classList.toggle("dark")
  try {
    localStorage.setItem("theme", dark ? "dark" : "light")
  } catch {
    // storage is blocked: the choice lasts until the page is reloaded
  }
}

/** The moon in light mode and the sun in dark mode. The stylesheet shows the right one. */
export function ThemeToggle() {
  return (
    <button type="button" className="spt-theme" onClick={flipTheme} aria-label="Toggle dark mode" title="Toggle dark mode">
      <svg className="spt-moon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinejoin="round">
        <path d="M13.4 9.8A5.6 5.6 0 0 1 6.2 2.6a5.6 5.6 0 1 0 7.2 7.2Z" />
      </svg>
      <svg className="spt-sun" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round">
        <circle cx="8" cy="8" r="3" />
        <path d="M8 1.4v1.4M8 13.2v1.4M1.4 8h1.4M13.2 8h1.4M3.3 3.3l1 1M11.7 11.7l1 1M3.3 12.7l1-1M11.7 4.3l1-1" />
      </svg>
    </button>
  )
}
