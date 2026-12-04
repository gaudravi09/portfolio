import { IconBase, type IconProps } from './icon-base';

export function ChevronDownIcon(props: IconProps) {
  return (
    <IconBase grid={10} strokeWidth={1.4} {...props}>
      <path d="m2 3.5 3 3 3-3" />
    </IconBase>
  );
}
