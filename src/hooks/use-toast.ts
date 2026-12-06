import * as React from 'react';
import { useLater } from '@/hooks/use-later';

export type ToastMessage = { id: number; text: string };

/** One short message at a time. `say` shows it, and it clears itself. */
export function useToast() {
  const [toast, setToast] = React.useState<ToastMessage | null>(null);
  const seq = React.useRef(0);
  const later = useLater();

  const say = React.useCallback(
    (text: string) => {
      const id = ++seq.current;
      setToast({ id, text });
      later(() => setToast((t) => (t && t.id === id ? null : t)), 2400);
    },
    [later]
  );

  return { toast, say };
}
