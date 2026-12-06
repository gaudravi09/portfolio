import { IconBase, type IconProps } from '@/components/icons/icon-base';

export function MoonIcon(props: IconProps) {
  return (
    <IconBase grid={16} strokeWidth={1.3} {...props}>
      <path d="M13.4 9.8A5.6 5.6 0 0 1 6.2 2.6a5.6 5.6 0 1 0 7.2 7.2Z" />
    </IconBase>
  );
}
