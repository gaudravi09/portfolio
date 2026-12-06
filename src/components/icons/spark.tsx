import { IconBase, type IconProps } from '@/components/icons/icon-base';

export function SparkIcon(props: IconProps) {
  return (
    <IconBase grid={14} strokeWidth={1.2} {...props}>
      <path d="M7 1.5c.5 3 2 4.5 5.5 5.5C9 8 7.5 9.5 7 12.5 6.5 9.5 5 8 1.5 7 5 6 6.5 4.5 7 1.5Z" />
    </IconBase>
  );
}
