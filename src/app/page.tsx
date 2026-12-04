import Portfolio from '@/components/portfolio/portfolio';
import { resume } from '@/data/resume';

export default function Home() {
  return <Portfolio {...resume} />;
}
