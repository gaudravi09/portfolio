import { IconBase, type IconProps } from '@/components/icons/icon-base';

export function LinkedinIcon(props: IconProps) {
  return (
    <IconBase grid={16} strokeWidth={1.25} {...props}>
      <rect x="2" y="2" width="12" height="12" rx="2.4" />
      <path d="M5.2 7.2v3.8M7.8 11V7.2m0 1.6c0-1.4 3-2.2 3 .2V11" />
      <circle cx="5.2" cy="5.1" r=".5" fill="currentColor" />
    </IconBase>
  );
}
