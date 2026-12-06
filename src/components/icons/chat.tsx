import { IconBase, type IconProps } from '@/components/icons/icon-base';

export function ChatIcon(props: IconProps) {
  return (
    <IconBase grid={14} strokeWidth={1.3} {...props}>
      <path d="M7 1.6c3 0 5.4 2 5.4 4.6S10 10.8 7 10.8c-.6 0-1.2-.1-1.8-.2L2.4 12l.7-2.4C2.1 8.7 1.6 7.5 1.6 6.2 1.6 3.6 4 1.6 7 1.6Z" />
    </IconBase>
  );
}
