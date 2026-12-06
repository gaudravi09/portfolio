import { IconBase, type IconProps } from '@/components/icons/icon-base';

export function DownloadIcon(props: IconProps) {
  return (
    <IconBase grid={14} strokeWidth={1.3} {...props}>
      <path d="M7 2v7M4 6.4 7 9.4l3-3M2.4 11.8h9.2" />
    </IconBase>
  );
}
