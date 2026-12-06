import { IconBase, type IconProps } from '@/components/icons/icon-base';

export function CapIcon(props: IconProps) {
  return (
    <IconBase grid={20} strokeWidth={1.5} {...props}>
      <path d="M1.8 8 10 4l8.2 4L10 12Z" fill="currentColor" />
      <path d="M5.4 9.9v3.6c2.6 2 6.6 2 9.2 0V9.9M18.2 8v4.4" />
    </IconBase>
  );
}
