import { IconBase, type IconProps } from '@/components/icons/icon-base';

export function StackOverflowIcon(props: IconProps) {
  return (
    <IconBase grid={16} strokeWidth={1.25} {...props}>
      <path d="M3.2 9.8v3.8h8.2V9.8" />
      <path d="M5.4 11.5h3.8M5.6 9.3l3.7.6M6.4 7.1l3.4 1.6M7.9 5.1l2.8 2.5M9.9 3.7l1.9 3.2" />
    </IconBase>
  );
}
