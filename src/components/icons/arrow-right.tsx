import { IconBase, type IconProps } from '@/components/icons/icon-base';

export function ArrowRightIcon(props: IconProps) {
  return (
    <IconBase grid={14} strokeWidth={1.3} {...props}>
      <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" />
    </IconBase>
  );
}
