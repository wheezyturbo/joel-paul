import type { Metadata } from 'next';
import Link from 'next/link';
import { Bone, Buried, Edge, Rock, Shell, Worm } from '@/components/art/scenery';
import { Gift } from '@/components/art/toys/gift';
import { Mail } from '@/components/art/toys/mail';
import { Meters } from '@/components/art/toys/meters';
import { Phish } from '@/components/art/toys/phish';
import { vars } from '@/components/art/vars';
import { Toy } from '@/components/Toy';
import { RESUME } from '@/content/me';
import { page } from '@/lib/page';

export const metadata: Metadata = page({
  title: 'Work | Joel Paul, Go backend engineer',
  description: 'Go services and cloud infrastructure at Vonnue Innovations, and an email product, an uptime monitor and a stock manager at Knot Host.',
  path: '/work/',
});

const LAYERS = [
  ['The service', 'Go, PostgreSQL, TypeScript'],
  ['What runs it', 'Kubernetes, Cilium, Docker, Linux'],
  ['What ships it', 'Argo CD, GitOps, GitHub Actions'],
  ['What it’s built on', 'Terraform, Vault'],
  ['What wakes me up', 'Prometheus, Grafana'],
];

const Job = ({ company, role, dates }: { company: string; role: string; dates: string }) => (
  <header className="job">
    <h2>{company}</h2>
    <p>
      {role}
      <br />
      {dates}
    </p>
  </header>
);

export default function Work() {
  return (
    <main id="main" className="night under">
      <section className="soil opening">
        <div className="wrap">
          <div className="intro">
            <h1>The day job</h1>
            <p className="big">Go services, and the infrastructure they run on. Some of it belongs to clients, so it goes unnamed here.</p>
          </div>
          <Buried
            className="r0"
            things={[
              [<Worm />, '4%', 118, 0, -8],
              [<Rock color="#7d2b45" dark="#6a2038" />, '46%', 74, 18, 12],
              [<Bone />, '80%', 104, -6, -14],
            ]}
          />

          <Job company="Vonnue Innovations" role="Software Engineer" dates="August 2025 to now" />
          <article className="room">
            <Toy kind="gift" label="Open the gift">
              <Gift />
            </Toy>
            <div className="words">
              <h3>A digital gifting platform</h3>
              <p>Backend work in Go, and the cloud infrastructure it runs on.</p>
            </div>
          </article>
          <article className="room flip">
            <Toy kind="meters" label="Read the meters">
              <Meters />
            </Toy>
            <div className="words">
              <h3>A building energy platform</h3>
              <p>Backend and cloud infrastructure for a platform that monitors electricity, gas, water and heat in commercial buildings.</p>
            </div>
          </article>
          <article className="room">
            <Toy kind="phish" label="Check who sent it">
              <Phish />
            </Toy>
            <div className="words">
              <h3>An email security product</h3>
              <p>Infrastructure for a product that catches phishing, scans for malware and checks who really sent a mail.</p>
            </div>
          </article>

          <Buried
            className="r1"
            things={[
              [<Shell />, '8%', 92, 6, 10],
              [<Rock color="#93324d" dark="#7d2b45" />, '58%', 70, 24, -6],
              [<Worm />, '84%', 110, 0, 6],
            ]}
          />

          <Job company="Knot Host" role="Junior Full Stack Developer" dates="March 2024 to July 2025" />
          <article className="room flip">
            <Toy kind="mail" label="Untie the letter">
              <Mail />
            </Toy>
            <div className="words">
              <h3>KnotMail, an email product</h3>
              <p>I worked on its Go services, web client and app.</p>
            </div>
          </article>
          <div className="also">
            <p>
              <b>An uptime monitor</b> that checks websites and SSL certificates and sends alerts to Slack. I worked on the job queue behind its scheduler.
            </p>
            <p>
              <b>A stock manager</b> with low-stock email alerts, and a point of sale system, deployed with GitHub Actions.
            </p>
          </div>
        </div>
      </section>

      <section className="layers" id="skills">
        <Edge color="#101a4d" cut="b" />
        <h2>What it all stands on</h2>
        <dl>
          {LAYERS.map(([what, tools], i) => (
            <div key={what} style={vars({ '--n': i })}>
              <Edge color="var(--c)" cut={i % 2 ? 'b' : 'a'} />
              <dt>{what}</dt>
              <dd>{tools}</dd>
            </div>
          ))}
        </dl>
        <p className="fossil">
          Also down here, a well-preserved <b>BSc Computer Science</b> from Kannur University, 2020 to 2023.
        </p>
      </section>

      <nav className="next blue" aria-label="Next page">
        <Edge color="var(--deep)" cut="b" />
        <div className="wrap">
          <p>Dig further</p>
          <Link href="/projects/">The projects I do for fun</Link>
          <p className="links">
            <a className="tag" href={RESUME}>
              Résumé
            </a>
            <Link href="/contact/">Write me a letter</Link>
          </p>
        </div>
      </nav>
    </main>
  );
}
