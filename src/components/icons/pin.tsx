import { IconBase, type IconProps } from '@/components/icons/icon-base';

export function PinIcon(props: IconProps) {
  return (
    <IconBase grid={14} strokeWidth={1.2} {...props}>
      <path d="M7 12.6s4.4-3.8 4.4-7a4.4 4.4 0 0 0-8.8 0c0 3.2 4.4 7 4.4 7Z" />
      <circle cx="7" cy="5.6" r="1.5" />
    </IconBase>
  );
}
