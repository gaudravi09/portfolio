import { IconBase, type IconProps } from '@/components/icons/icon-base';

export function CheckIcon(props: IconProps) {
  return (
    <IconBase grid={14} strokeWidth={1.6} {...props}>
      <path d="m3 7.4 2.6 2.6L11 4.4" />
    </IconBase>
  );
}
