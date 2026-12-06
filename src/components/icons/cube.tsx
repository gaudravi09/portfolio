import { IconBase, type IconProps } from '@/components/icons/icon-base';

export function CubeIcon(props: IconProps) {
  return (
    <IconBase grid={20} strokeWidth={1.5} {...props}>
      <path d="M10 3 16.5 6.6v6.8L10 17l-6.5-3.6V6.6ZM3.5 6.6 10 10.2l6.5-3.6M10 10.2V17" />
    </IconBase>
  );
}
