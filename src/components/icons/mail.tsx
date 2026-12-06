import { IconBase, type IconProps } from '@/components/icons/icon-base';

export function MailIcon(props: IconProps) {
  return (
    <IconBase grid={16} strokeWidth={1.25} {...props}>
      <rect x="1.8" y="3.4" width="12.4" height="9.2" rx="1.6" />
      <path d="m2.4 4.4 5.6 4.2 5.6-4.2" />
    </IconBase>
  );
}
