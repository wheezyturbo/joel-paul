import type { Metadata } from 'next';
import Link from 'next/link';
import { Cage, Field, Headframe } from '@/components/art/mine';
import { Bone, Cloud, Edge, Fish, Gem, Rock, Shell, Worm } from '@/components/art/scenery';
import { Lift } from '@/components/Lift';
import { Outro } from '@/components/Outro';
import { Toy } from '@/components/Toy';
import { projects } from '@/content/projects';
import { page } from '@/lib/page';

export const metadata: Metadata = page({
  title: 'Projects | Joel Paul, Go backend engineer',
  description:
    'Six projects: an Android kernel build, an offline-first ebook reader on Postgres, a music player and a headphone panel in C, a self-updating camera and a video player. Each one says what is proven and what isn’t.',
  path: '/projects/',
});

const LOST = [<Worm key="worm" />, <Fish key="fish" />, <Shell key="shell" />, <Bone key="bone" />, <Gem key="gem" />, <Rock key="rock" color="#5b6bb8" dark="#33407f" />];

export default function Projects() {
  return (
    <main id="main" className="mine under">
      <section className="surface">
        <i className="cloud c1" aria-hidden>
          <Cloud shape="M8 62 L30 34 L58 38 L82 8 L124 14 L140 34 L176 30 L194 60 L150 74 L40 76Z" />
        </i>
        <div className="wrap">
          <div className="hello">
            <h1>Six floors of projects</h1>
            <p className="big">All mine, and written with Claude, an AI coding agent. Every floor says what’s proven and what isn’t yet.</p>
          </div>
          <nav className="panel" aria-label="Projects">
            <ol>
              {projects.map(({ slug, name, shows }) => (
                <li key={slug}>
                  <a href={`#${slug}`}>
                    <b>{name}</b> <span>{shows}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
        <div className="tower">
          <Headframe />
        </div>
        <Field />
      </section>

      <div className="levels">
        <div className="shaft">
          <Lift>
            <Cage />
          </Lift>
        </div>
        {projects.map(({ slug, name, card, proven, open, builtWith, links, toy }, i) => (
          <article key={slug} id={slug} className={`floor f${i + 1}`}>
            <Edge color="var(--earth)" cut={i % 2 ? 'b' : 'a'} />
            <div className="chamber">
              <Toy kind={toy.kind} label={toy.poke}>
                {toy.art}
              </Toy>
              <div className="words">
                <h2>
                  <Link href={`/projects/${slug}/`}>{name}</Link>
                </h2>
                <p>{card}</p>
                <p className="aside">{builtWith}</p>
                <p className="links">
                  <Link className="tag" href={`/projects/${slug}/`}>
                    How it works
                  </Link>
                  {links.map(({ label, href }) => (
                    <a key={href} href={href}>
                      {label}
                      <span className="hush">: {name}</span>
                    </a>
                  ))}
                </p>
              </div>
              <dl className="notes">
                <div className="yes">
                  <dt>Proven</dt>
                  <dd>{proven}</dd>
                </div>
                <div className="no">
                  <dt>Not yet</dt>
                  <dd>{open}</dd>
                </div>
              </dl>
              <i className="lost-thing" aria-hidden>
                {LOST[i]}
              </i>
            </div>
          </article>
        ))}
      </div>

      <Outro from="var(--bottom)" title="That’s the bottom">
        The rest I build at work, above ground. If you need someone for a Go service and what it runs on, drop me a letter.
      </Outro>
    </main>
  );
}
