import { IconBase, type IconProps } from '@/components/icons/icon-base';

export function UserIcon(props: IconProps) {
  return (
    <IconBase grid={24} strokeWidth={1.6} {...props}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="9.6" r="3.4" />
      <path d="M5.6 18.8c1.4-2.8 3.8-4.2 6.4-4.2s5 1.4 6.4 4.2" />
    </IconBase>
  );
}
