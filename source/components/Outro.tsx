import Link from 'next/link';
import { GITHUB, MAIL, RESUME } from '@/content/me';
import { Critter, NAME } from './art/critter';
import { Hanging } from './art/scenery';
import { Crowd } from './Crowd';
import { Tally } from './Tally';

export const Letters = () => (
  <>
    <Crowd letters={NAME.map(({ letter }, i) => ({ letter, art: <Critter i={i} /> }))} />
    <svg className="meadow" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
      <path d="M0 120 V30 L220 8 L520 24 L800 4 L1120 22 L1440 10 V120Z" fill="#1f8a5b" />
      <path d="M0 120 V74 L300 56 L700 80 L1080 58 L1440 76 V120Z" fill="#12684a" />
    </svg>
  </>
);

/** The way out at the bottom of a page: how to reach me, and everyone jumping. */
export function Outro({ from, title, children, showTally = false }: { from: string; title: string; children: React.ReactNode; showTally?: boolean }) {
  return (
    <section className="core" id="contact">
      <Hanging color={from} />
      <div className="wrap">
        <h2>{title}</h2>
        <p className="big">{children}</p>
        <a className="mail-me" href={`mailto:${MAIL}`}>
          {MAIL}
        </a>
        <p className="links">
          <Link className="tag" href="/contact/">
            Write me a letter
          </Link>
          <a href={RESUME}>Résumé</a>
          <a href={GITHUB} rel="me">
            GitHub
          </a>
        </p>
        {showTally && <Tally />}
      </div>
      <Letters />
    </section>
  );
}
