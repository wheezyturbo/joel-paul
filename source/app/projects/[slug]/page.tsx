import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Edge } from '@/components/art/scenery';
import { Toy } from '@/components/Toy';
import { SITE } from '@/content/me';
import { projects } from '@/content/projects';
import { page } from '@/lib/page';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return projects.findIndex((p) => p.slug === slug);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const project = projects[await find(props)];
  return project ? page({ title: project.pageTitle, description: project.description, path: `/projects/${project.slug}/`, type: 'article' }) : {};
}

export default async function CaseStudy(props: Props) {
  const at = await find(props);
  if (at < 0) notFound();
  const { slug, name, title, lead, description, toy, links, body, builtWith, facts } = projects[at];
  const next = projects[(at + 1) % projects.length];
  const article = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: title,
    description,
    url: `${SITE}/projects/${slug}/`,
    author: { '@type': 'Person', name: 'Joel Paul', url: `${SITE}/` },
  };

  return (
    <main id="main" className="night">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <article>
        <header className="case-head">
          <div className="wrap">
            <div>
              <Link className="back" href={`/projects/#${slug}`}>
                Back to the projects
              </Link>
              <p className="which">{name}</p>
              <h1>{title}</h1>
              <p>{lead}</p>
              <p className="links">
                {links.map(({ label, href }, i) => (
                  <a key={href} className={i ? undefined : 'tag'} href={href}>
                    {label}
                  </a>
                ))}
              </p>
            </div>
            <Toy kind={toy.kind} label={toy.poke}>
              {toy.art}
            </Toy>
          </div>
        </header>
        <div className="paper">
          <Edge color="var(--paper)" />
          <div className="wrap case">
            <div className="prose">{body}</div>
            <dl className="glance">
              <div>
                <dt>Built with</dt>
                <dd>{builtWith}</dd>
              </div>
              {facts.map(([what, fact]) => (
                <div key={what}>
                  <dt>{what}</dt>
                  <dd>{fact}</dd>
                </div>
              ))}
              <div>
                <dt>Written with</dt>
                <dd>Claude, an AI coding agent</dd>
              </div>
            </dl>
          </div>
        </div>
      </article>
      <nav className="next" aria-label="Next project">
        <Edge color="var(--soil)" cut="b" />
        <div className="wrap">
          <p>Dig further: {next.name}</p>
          <Link href={`/projects/${next.slug}/`}>{next.title}</Link>
        </div>
      </nav>
    </main>
  );
}
