import { IconBase, type IconProps } from '@/components/icons/icon-base';

export function CloseIcon(props: IconProps) {
  return (
    <IconBase grid={12} strokeWidth={1.4} {...props}>
      <path d="m2.5 2.5 7 7M9.5 2.5l-7 7" />
    </IconBase>
  );
}
