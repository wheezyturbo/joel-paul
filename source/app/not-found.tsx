import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone } from '@/components/art/toys/phone';
import { Toy } from '@/components/Toy';

export const metadata: Metadata = { title: 'Nothing buried here | Joel Paul', description: 'This page isn’t down here. The rest of the site is, though.' };

export default function NotFound() {
  return (
    <main id="main" className="night">
      <section className="case-head lost">
        <div className="wrap">
          <div>
            <h1>Nothing buried here</h1>
            <p>This page isn’t down here. The rest of the site is, though.</p>
            <p className="links">
              <Link className="tag" href="/">
                Back to the surface
              </Link>
              <Link href="/projects/">See the projects</Link>
            </p>
          </div>
          <Toy kind="phone" label="Poke it">
            <Phone />
          </Toy>
        </div>
      </section>
    </main>
  );
}
