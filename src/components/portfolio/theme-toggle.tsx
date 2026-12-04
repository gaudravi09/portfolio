import { Icon } from '@/components/icons';

// The page is dark when <html> has the `dark` class. The root layout sets it
// before first paint from the choice saved here, or else from the system theme.
function flipTheme() {
  const dark = document.documentElement.classList.toggle('dark');
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {
    // storage is blocked: the choice lasts until the page is reloaded
  }
}

/** The moon in light mode and the sun in dark mode. The stylesheet shows the right one. */
export function ThemeToggle() {
  return (
    <button type="button" className="spt-theme" onClick={flipTheme} aria-label="Toggle dark mode" title="Toggle dark mode">
      <Icon name="moon" className="spt-moon" />
      <Icon name="sun" className="spt-sun" />
    </button>
  );
}
