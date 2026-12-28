export type Project = {
  slug: string;
  name: string;
  /** What an employer can see in it, in a few words. */
  shows: string;
  card: string;
  proven: string;
  open: string;
  links: { label: string; href: string }[];
  toy: { kind: string; poke: string; art: React.ReactNode };

  title: string;
  lead: string;
  pageTitle: string;
  description: string;
  builtWith: string;
  facts: [string, React.ReactNode][];
  body: React.ReactNode;
};
