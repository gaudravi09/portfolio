import { IconBase, type IconProps } from '@/components/icons/icon-base';

export function SunIcon(props: IconProps) {
  return (
    <IconBase grid={16} strokeWidth={1.3} {...props}>
      <circle cx="8" cy="8" r="3" />
      <path d="M8 1.4v1.4M8 13.2v1.4M1.4 8h1.4M13.2 8h1.4M3.3 3.3l1 1M11.7 11.7l1 1M3.3 12.7l1-1M11.7 4.3l1-1" />
    </IconBase>
  );
}
