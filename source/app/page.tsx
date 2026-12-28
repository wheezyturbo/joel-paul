import type { Metadata } from 'next';
import Link from 'next/link';
import { Critter, NAME } from '@/components/art/critter';
import { Bird, Bone, Buried, Bush, Cloud, Edge, Fish, Flower, Gem, Rock, Sheep, Tree, Worm } from '@/components/art/scenery';
import { Desk } from '@/components/art/toys/desk';
import { Pass } from '@/components/art/toys/pass';
import { Classic, Pad, Telly } from '@/components/art/pastimes';
import { Gift } from '@/components/art/toys/gift';
import { vars } from '@/components/art/vars';
import { Outro } from '@/components/Outro';
import { KnockButton, Scene, Signpost } from '@/components/Scene';
import { Toy } from '@/components/Toy';
import { GITHUB, MAIL, RESUME, SITE } from '@/content/me';
import { projects } from '@/content/projects';
import { page } from '@/lib/page';

const title = 'Joel Paul, Go backend engineer (Kubernetes, remote)';
const description = 'Joel Paul builds Go services and runs what they stand on: PostgreSQL, Kubernetes, Argo CD and Terraform. Based in India and looking for remote backend work.';
export const metadata: Metadata = page({ title, description, path: '/' });

const person = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: `${SITE}/`,
  mainEntity: {
    '@type': 'Person',
    name: 'Joel Paul',
    jobTitle: 'Software Engineer',
    worksFor: { '@type': 'Organization', name: 'Vonnue Innovations' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Kannur University' },
    email: `mailto:${MAIL}`,
    sameAs: [GITHUB],
    knowsAbout: ['Go', 'PostgreSQL', 'TypeScript', 'Kubernetes', 'Cilium', 'Docker', 'Terraform', 'Vault', 'Argo CD', 'Prometheus', 'Grafana'],
  },
};

const Word = ({ word, row }: { word: string; row: number }) => (
  <div className={`word w${row}`} role="group" aria-label={word}>
    {NAME.slice(row * 4, row * 4 + 4).map(({ letter, color, dark }, n) => (
      <button key={n} className="letter" type="button" aria-label={`Rip up the letter ${letter}`} data-dark={dark} data-color={color} style={vars({ '--i': row * 4 + n })}>
        <Critter i={row * 4 + n} />
      </button>
    ))}
  </div>
);

const Hill = ({ className, box, layers }: { className: string; box: string; layers: [string, string][] }) => (
  <svg className={`hill ${className}`} viewBox={box} preserveAspectRatio="none" aria-hidden>
    {layers.map(([shape, color]) => (
      <g key={color}>
        <path className="sh" fill="#1d1220" fillOpacity={0.13} d={shape} transform="translate(0 -12)" />
        <path d={shape} fill={color} />
      </g>
    ))}
  </svg>
);

const Hills = () => (
  <>
    <div className="far" aria-hidden>
      <i className="sun s3" />
      <i className="sun s2" />
      <i className="sun s1" />
      <svg className="peaks" viewBox="0 0 1440 260" preserveAspectRatio="none">
        <path d="M0 260 L0 70 L160 16 L300 84 L470 6 L620 90 L760 34 L900 96 L1060 10 L1210 74 L1330 22 L1440 60V260Z" fill="#fba9c2" />
        <path d="M0 260 L0 120 L110 60 L210 104 L330 20 L450 96 L560 58 L690 130 L820 44 L960 112 L1100 30 L1240 100 L1350 62 L1440 108 L1440 260Z" fill="#f58fb0" />
      </svg>
    </div>
    <i className="cloud c1" aria-hidden>
      <Cloud shape="M8 62 L30 34 L58 38 L82 8 L124 14 L140 34 L176 30 L194 60 L150 74 L40 76Z" />
    </i>
    <i className="cloud c2" aria-hidden>
      <Cloud shape="M8 58 L42 30 L70 34 L104 12 L138 32 L186 40 L190 64 L96 74 L30 72Z" />
    </i>
    <i className="bird" aria-hidden>
      <Bird />
    </i>
  </>
);

const Meadow = () => (
  <>
    <Hill className="hb" box="0 0 1440 500" layers={[['M0 500 V60 L180 20 L420 70 L640 30 L900 120 L1160 90 L1440 150 V500Z', '#6fcf9b']]} />
    <div className="grove g0" aria-hidden>
      <i style={{ left: '2%' }}>
        <Tree color="#28bd80" dark="#1f8a5b" />
      </i>
      <i style={{ left: '46%', scale: '.8' }}>
        <Tree color="#1fa06a" dark="#12684a" />
      </i>
      <i style={{ left: '93%', scale: '1.15' }}>
        <Tree color="#28bd80" dark="#1f8a5b" />
      </i>
    </div>
    <Hill
      className="h0"
      box="0 0 1440 500"
      layers={[
        ['M0 500 V8 L120 2 L380 10 L640 0 L770 12 L860 60 L960 170 L1080 230 L1440 260 V500Z', '#1f8a5b'],
        ['M0 500 V120 L260 90 L520 130 L760 190 L980 330 L1440 380 V500Z', '#1a7d51'],
      ]}
    />
    <Hill className="h1" box="0 0 1440 300" layers={[['M0 300 V150 L200 120 L420 130 L600 60 L700 10 L900 2 L1180 9 L1440 0 V300Z', '#12684a']]} />
    <div className="grove g1" aria-hidden>
      {(
        [
          ['27%', '1', '#ffd9e4'],
          ['31%', '.75', '#ee3f2c'],
          ['43%', '1.1', '#fff3e6'],
          ['62%', '.8', '#ff8fb0'],
          ['89%', '1', '#ffd9e4'],
          ['93%', '.7', '#ee3f2c'],
        ] as const
      ).map(([left, scale, color]) => (
        <i key={left} style={{ left, scale }}>
          <Flower color={color} />
        </i>
      ))}
    </div>
    <div className="field" aria-hidden>
      <i style={{ left: '3%', top: '20%', width: '7.5rem' }}>
        <Bush color="#28bd80" dark="#1f8a5b" />
      </i>
      <i style={{ left: '33%', top: '60%', width: '4.6rem' }}>
        <Sheep />
      </i>
      <i style={{ left: '37%', top: '12%', width: '3.3rem' }}>
        <Sheep />
      </i>
      <i style={{ left: '25%', top: '18%', width: '1.3rem' }}>
        <Flower color="#fff3e6" />
      </i>
      <i style={{ left: '27.5%', top: '30%', width: '1rem' }}>
        <Flower color="#ffd9e4" />
      </i>
    </div>
  </>
);

export default function Home() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Scene>
        <Hills />
        <div className="say">
          <h1>
            <span className="hush">Joel Paul, </span>Go backend engineer who runs the servers too
          </h1>
          <p>Go on, throw my name around. Something always puts it back. That’s roughly my job.</p>
          <p className="links">
            <a className="tag" href={RESUME}>
              Résumé
            </a>
            <KnockButton />
          </p>
          <p className="now">Software Engineer at Vonnue Innovations</p>
        </div>
        <Word word="Joel" row={0} />
        <Word word="Paul" row={1} />
        <Meadow />
        <Signpost />
      </Scene>

      <div className="under">
        <section className="soil" id="work">
          <Edge color="var(--soil)" />
          <div className="wrap">
            <Buried
              className="r0"
              things={[
                [<Worm />, '4%', 118, 0, -8],
                [<Rock color="#7d2b45" dark="#6a2038" />, '46%', 74, 18, 12],
                [<Bone />, '80%', 104, -6, -14],
              ]}
            />
            <div className="intro">
              <h2>Now the part nobody sees</h2>
              <p className="big">People use what’s on top. I work on what holds it up. Poke anything that looks at you.</p>
            </div>
            <div className="room">
              <Toy kind="gift" label="Open the gift">
                <Gift />
              </Toy>
              <div className="words posts">
                <h3>Vonnue Innovations</h3>
                <p>
                  <b>Software Engineer, August 2025 to now.</b> Go services and cloud infrastructure for a gifting platform, a building energy platform and an email security product.
                </p>
                <h3>Knot Host</h3>
                <p>
                  <b>Junior Full Stack Developer, March 2024 to July 2025.</b> An email product, an uptime monitor and a stock manager.
                </p>
                <p className="links">
                  <Link className="tag" href="/work/">
                    See the work
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="deep" id="projects">
          <Edge color="var(--deep)" cut="b" />
          <div className="wrap">
            <Buried
              className="r2"
              things={[
                [<Gem />, '10%', 84, 10, 8],
                [<Fish />, '50%', 130, 0, -6],
                [<Gem />, '88%', 60, 24, 14],
              ]}
            />
            <div className="intro">
              <h2>Things I dug up for fun</h2>
              <p className="big">Four projects of my own, written with Claude, an AI coding agent.</p>
            </div>
            <ul className="finds">
              {projects.map(({ slug, name, shows, toy }) => (
                <li key={slug}>
                  <Toy kind={toy.kind} label={toy.poke}>
                    {toy.art}
                  </Toy>
                  <h3>
                    <Link href={`/projects/${slug}/`}>{name}</Link>
                  </h3>
                  <p>{shows}</p>
                </li>
              ))}
            </ul>
            <p className="links">
              <Link className="tag" href="/projects/">
                Take the lift down
              </Link>
            </p>
          </div>
        </section>

        <section className="about" id="about">
          <Edge color="var(--about)" />
          <div className="wrap room">
            <Toy kind="desk" label="Nudge the lamp">
              <Desk />
            </Toy>
            <div className="words">
              <h2>Who’s digging</h2>
              <p className="big">I’m Joel. I build Go services, and I look after the infrastructure they run on. I’ve also taken an email app from front end to back end.</p>
              <p>My camera app attacks itself with a forged update on every test run, and my kernel build is fed broken parts to prove its checks can say no.</p>
              <dl>
                <div>
                  <dt>Working since</dt>
                  <dd>March 2024</dd>
                </div>
                <div>
                  <dt>Based in</dt>
                  <dd>India, UTC+5:30</dd>
                </div>
                <div>
                  <dt>Looking for</dt>
                  <dd>Remote Go backend work, close to the infrastructure</dd>
                </div>
              </dl>
            </div>
          </div>
          <div className="wrap">
            <Buried
              className="shut"
              things={[
                [<Classic />, '6%', 92, 0, -9],
                [<Telly />, '42%', 124, 14, 6],
                [<Pad />, '79%', 128, 2, -11],
              ]}
            />
            <div className="room flip">
              <Toy kind="pass" label="Send the car down the mountain">
                <Pass />
              </Toy>
              <div className="words">
                <h2>With the laptop shut</h2>
                <p className="big">I love reading classics, watching anime and playing games.</p>
                <p>I’m also into cars, modding and driving, and I absolutely love Initial D. That’s why there’s a mountain road in here.</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Outro from="var(--about)" title="You’ve come out the other side" showTally>
        If you need someone to build a Go service and keep it standing, drop me a letter.
      </Outro>
    </main>
  );
}
