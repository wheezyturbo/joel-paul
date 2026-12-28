import { Book } from '@/components/art/toys/book';
import type { Project } from './types';

export const folio: Project = {
  slug: 'folio',
  name: 'Folio',
  shows: 'Offline sync on Postgres',
  card: 'An ebook reader that works with no signal. Read on your phone, highlight on your laptop, and both catch up later without overwriting each other.',
  proven: 'It’s live. Its tests cover two devices offline at once, and one whose clock runs fast.',
  open: 'It can’t merge two offline edits to the same note. The later one wins.',
  links: [{ label: 'Try Folio', href: 'https://folio-reads-y784.netlify.app/' }],
  toy: { kind: 'book', poke: 'Turn the pages', art: <Book /> },

  title: 'Syncing an offline reader without losing a change',
  lead: 'An ebook reader that works with no signal. Read on your phone, highlight on your laptop, and both catch up later without overwriting each other.',
  pageTitle: 'Syncing an offline reader without losing a change | Joel Paul',
  description:
    'Case study: an offline-first ebook reader that syncs through one Postgres table, with row-level security, commit-ordered revisions and tests for the race conditions.',
  builtWith: 'PostgreSQL, Supabase, TypeScript, Svelte, GitHub Actions',
  facts: [
    ['Status', 'Live'],
    ['Live', <a href="https://folio-reads-y784.netlify.app/">Open Folio</a>],
    ['Code', 'Private'],
  ],
  body: (
    <>
      <h2>The problem</h2>
      <p>
        Folio has to work on a train with no signal. You read on a phone, highlight on a laptop, and both catch up later. Neither device can wait for the network, and neither may
        quietly overwrite the other.
      </p>
      <h2>The device comes first</h2>
      <p>Every change is written to the browser’s own database before anything else. Sync runs in the background, and a failed upload never holds up reading progress.</p>
      <h2>One table, one function</h2>
      <p>
        Books, progress, notes and reading time are all rows in a single Postgres table with a timestamp. Browsers can read their own rows, but can only write through one database
        function, <code>push_records()</code>.
      </p>
      <ol>
        <li>
          <b>Push</b> The device sends up to 200 changed rows at a time.
        </li>
        <li>
          <b>Decide</b> The newest version of each row wins. The function returns the winner, so a device with an old copy learns the newer one straight away.
        </li>
        <li>
          <b>Number</b> Each accepted row gets the next revision number.
        </li>
        <li>
          <b>Pull</b> A device asks only for rows after the last number it saw.
        </li>
      </ol>
      <h2>Two bugs that design avoids</h2>
      <p>
        <strong>The row nobody sees.</strong> Two writes run at once. The slower one takes a lower number but commits last. Another device has already read past that number and
        never goes back for it. The function takes a lock for each user, so numbers always become visible in order.
      </p>
      <p>
        <strong>The clock that always wins.</strong> If newest wins, a device with a fast clock beats every other device. The server limits timestamps to one minute ahead of its
        own clock.
      </p>
      <h2>How it is checked</h2>
      <ul>
        <li>Sync tests cover both devices being offline, a change made during a push, and a device whose clock is fast.</li>
        <li>Database tests run on real Postgres and confirm that one user can’t read or write another’s rows, and that signed-out visitors can do nothing.</li>
        <li>Browser tests run the finished build in the Chrome and Safari engines.</li>
        <li>CI fails if the first load goes over 45 KB compressed.</li>
      </ul>
      <h2>Limits</h2>
      <p>
        Newest wins means that if you edit the same note on two offline devices, only the later edit survives. That is a fair trade for reading progress and highlights. It would
        not be for shared documents.
      </p>
    </>
  ),
};
