import { siteUrl } from '@/data/site';
import { resume } from '@/data/resume';
import { profileJsonLd } from '@/lib/structured-data';
import Portfolio from '@/components/portfolio/portfolio';

// "<" is escaped so nothing in the data can close the script tag early.
const jsonLd = JSON.stringify(profileJsonLd(resume, siteUrl)).replace(/</g, '\\u003c');

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Portfolio {...resume} />
    </>
  );
}
