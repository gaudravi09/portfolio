import { spanLabel } from '@/lib/dates';
import { useNow } from '@/hooks/use-now';

/** "Oct 2023 – May 2025" with how long that was underneath. */
export function DateRange({ start, end }: { start: string; end: string }) {
  const now = useNow();
  return (
    <p className="spt-date">
      {start} – {end}
      <small>{now ? spanLabel(start, end, now) : ''}</small>
    </p>
  );
}
