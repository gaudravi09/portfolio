import Image from 'next/image';
import { Icon } from '@/components/icons';
import type { Logo } from '@/types/resume';

/** A company, project or school mark: a coloured tile with a logo image, a glyph or letters. */
export function LogoTile({ logo, name, size = 22, round = false }: { logo?: Logo; name: string; size?: number; round?: boolean }) {
  const color = logo?.color ?? '#6b6b6b';
  const text = logo?.text ?? (logo?.glyph ? '' : name.trim().charAt(0).toUpperCase());
  return (
    <span className={'spt-logo' + (round ? ' is-round' : '')} style={{ width: size, height: size, background: color, color }} aria-hidden="true">
      {logo?.src ? (
        <Image src={logo.src} alt="" width={size} height={size} />
      ) : text ? (
        <b>{text}</b>
      ) : (
        <Icon name={logo?.glyph ?? 'cube'} size={size * 0.66} />
      )}
    </span>
  );
}
