import type { Metadata } from 'next';
import { Critter } from '@/components/art/critter';
import { Flyer } from '@/components/art/flyer';
import { Mailer } from '@/components/Mailer';
import { Letters } from '@/components/Outro';
import { Tally } from '@/components/Tally';
import { GITHUB, MAIL, RESUME } from '@/content/me';
import { page } from '@/lib/page';

export const metadata: Metadata = page({
  title: 'Contact | Joel Paul, Go backend engineer',
  description: 'Write to Joel Paul about remote Go backend and infrastructure work. Based in India, UTC+5:30.',
  path: '/contact/',
});

export default function Contact() {
  return (
    <main id="main">
      <section className="core opening">
        <div className="wrap post-room">
          <div>
            <h1>Drop me a letter</h1>
            <p className="big">I’m looking for remote Go backend work, close to the infrastructure. I’m in India, UTC+5:30.</p>
            <p className="or">Not a letter person?</p>
            <a className="mail-me" href={`mailto:${MAIL}`}>
              {MAIL}
            </a>
            <p className="links">
              <a className="tag" href={RESUME}>
                Résumé
              </a>
              <a href={GITHUB} rel="me">
                GitHub
              </a>
            </p>
            <Tally />
          </div>
          <Mailer flyer={<Flyer />} keeper={<Critter i={1} />} />
        </div>
        <Letters />
      </section>
    </main>
  );
}
