// Every icon on the site. Each one is a small React component in its own file,
// drawn inline so it takes the colour of the text around it.
import type { IconProps } from './icon-base';
import { ArrowRightIcon } from './arrow-right';
import { BriefcaseIcon } from './briefcase';
import { CapIcon } from './cap';
import { ChatIcon } from './chat';
import { CheckIcon } from './check';
import { ChevronDownIcon } from './chevron-down';
import { CloseIcon } from './close';
import { CubeIcon } from './cube';
import { DownloadIcon } from './download';
import { GithubIcon } from './github';
import { LinkedinIcon } from './linkedin';
import { MailIcon } from './mail';
import { MoonIcon } from './moon';
import { PinIcon } from './pin';
import { SparkIcon } from './spark';
import { StackOverflowIcon } from './stackoverflow';
import { SunIcon } from './sun';
import { UserIcon } from './user';

const icons = {
  'arrow-right': ArrowRightIcon,
  briefcase: BriefcaseIcon,
  cap: CapIcon,
  chat: ChatIcon,
  check: CheckIcon,
  'chevron-down': ChevronDownIcon,
  close: CloseIcon,
  cube: CubeIcon,
  download: DownloadIcon,
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: MailIcon,
  moon: MoonIcon,
  pin: PinIcon,
  spark: SparkIcon,
  stackoverflow: StackOverflowIcon,
  sun: SunIcon,
  user: UserIcon
};

export type IconName = keyof typeof icons;

/** An icon picked by name, for when the name comes from data: `<Icon name="mail" />`. */
export function Icon({ name, ...props }: IconProps & { name: IconName }) {
  const Drawing = icons[name];
  return <Drawing {...props} />;
}
