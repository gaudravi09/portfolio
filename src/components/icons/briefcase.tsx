import { IconBase, type IconProps } from '@/components/icons/icon-base';

export function BriefcaseIcon(props: IconProps) {
  return (
    <IconBase grid={14} strokeWidth={1.2} {...props}>
      <rect x="1.8" y="4.3" width="10.4" height="7.6" rx="1.5" />
      <path d="M5 4.3V3a.8.8 0 0 1 .8-.8h2.4A.8.8 0 0 1 9 3v1.3M1.8 7.8h10.4" />
    </IconBase>
  );
}
