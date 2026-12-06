// Every icon on the site. Each one is a small React component in its own file,
// drawn inline so it takes the colour of the text around it.
import { CapIcon } from '@/components/icons/cap';
import { PinIcon } from '@/components/icons/pin';
import { SunIcon } from '@/components/icons/sun';
import { UserIcon } from '@/components/icons/user';
import { MoonIcon } from '@/components/icons/moon';
import { MailIcon } from '@/components/icons/mail';
import { CubeIcon } from '@/components/icons/cube';
import { ChatIcon } from '@/components/icons/chat';
import { SparkIcon } from '@/components/icons/spark';
import { CheckIcon } from '@/components/icons/check';
import { CloseIcon } from '@/components/icons/close';
import { GithubIcon } from '@/components/icons/github';
import { LinkedinIcon } from '@/components/icons/linkedin';
import { DownloadIcon } from '@/components/icons/download';
import { BriefcaseIcon } from '@/components/icons/briefcase';
import type { IconProps } from '@/components/icons/icon-base';
import { ArrowRightIcon } from '@/components/icons/arrow-right';
import { ChevronDownIcon } from '@/components/icons/chevron-down';
import { StackOverflowIcon } from '@/components/icons/stackoverflow';

const icons = {
  cap: CapIcon,
  pin: PinIcon,
  sun: SunIcon,
  user: UserIcon,
  mail: MailIcon,
  moon: MoonIcon,
  cube: CubeIcon,
  chat: ChatIcon,
  check: CheckIcon,
  spark: SparkIcon,
  close: CloseIcon,
  github: GithubIcon,
  linkedin: LinkedinIcon,
  download: DownloadIcon,
  briefcase: BriefcaseIcon,
  'arrow-right': ArrowRightIcon,
  'chevron-down': ChevronDownIcon,
  stackoverflow: StackOverflowIcon
};

export type IconName = keyof typeof icons;

/** An icon picked by name, for when the name comes from data: `<Icon name="mail" />`. */
export function Icon({ name, ...props }: IconProps & { name: IconName }) {
  const Drawing = icons[name];
  return <Drawing {...props} />;
}
