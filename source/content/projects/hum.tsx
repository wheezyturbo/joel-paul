import { Hum } from '@/components/art/toys/hum';
import type { Project } from './types';

export const hum: Project = {
  slug: 'hum',
  name: 'hum',
  shows: 'Threads in C, without locks',
  card: 'A music player that lives in a terminal and works with vim keys. It searches YouTube Music, plays, queues and shows the lyrics in time with the song, in one C program of about 3,500 lines.',
  proven: 'The first release played real music on my laptop. CI drives it in a real terminal on Ubuntu and Arch.',
  open: 'YouTube’s bot check has stopped it since. A likely fix is written, but no real song has played with it yet.',
  links: [
    { label: 'Download it', href: 'https://github.com/wheezyturbo/hum/releases/latest' },
    { label: 'See the code', href: 'https://github.com/wheezyturbo/hum' },
  ],
  toy: { kind: 'hum', poke: 'Let the hummingbird play a song', art: <Hum /> },

  title: 'A music player that never makes your keys wait',
  lead: 'hum plays YouTube Music in a terminal, with vim keys and no account. Searches, lyrics and downloads all take time, and none of them may hold up a key press.',
  pageTitle: 'hum: a terminal music player in C that never makes your keys wait',
  description: 'How hum, an open source terminal music player in C, keeps slow network work away from the keyboard with one thread in charge, and what is not proven yet.',
  builtWith: 'C, libmpv, libcurl, yt-dlp, GitHub Actions',
  facts: [
    ['Status', '0.1.0 is out. Tested on Ubuntu and Arch, not on macOS yet.'],
    ['Licence', 'MIT'],
    ['Get it', <a href="https://github.com/wheezyturbo/hum/releases/latest">Newest release</a>],
    ['Code', <a href="https://github.com/wheezyturbo/hum">hum on GitHub</a>],
  ],
  body: (
    <>
      <h2>The problem</h2>
      <p>
        A music player is always waiting for something: a search, the lyrics, a download, the link to the next song. If the part that reads your keys does the waiting, the whole
        screen freezes until the network answers.
      </p>
      <h2>One thread owns everything</h2>
      <p>Only the main thread may change the queue, the pages or the screen. Slow work goes to a thread of its own, and the two never touch the same data.</p>
      <ol>
        <li>
          <b>Hand over</b> The main thread copies what the job needs, starts it and goes back to the keyboard.
        </li>
        <li>
          <b>Fetch</b> The job talks to YouTube Music or yt-dlp and writes only to its own result.
        </li>
        <li>
          <b>Report</b> It sends one pointer through a pipe. A write that small arrives whole, so jobs that finish together can’t mix.
        </li>
        <li>
          <b>Apply</b> The main thread wakes up, takes the result and draws it.
        </li>
      </ol>
      <p>Nothing is shared while a job runs, so the threads need no locks between them.</p>
      <h2>One table of commands</h2>
      <p>
        A key, the <code>:</code> prompt and <code>hum -c pause</code> in a shell all run the same command. So whatever you can press, you can also script or put on a media key.
        Favourites, history and playlists are plain text with one song to a line, so grep and git work on them.
      </p>
      <h2>How it is checked</h2>
      <ul>
        <li>The tests start the real program in a real terminal, press keys and read the screen. A small server stands in for YouTube, so they never touch the network.</li>
        <li>They cover links that expire, a lookup that is refused, undo in the queue and a window too small to draw in.</li>
        <li>CI repeats them with two compilers, with memory-error checks switched on, and on Arch with the newest mpv.</li>
      </ul>
      <h2>What went wrong</h2>
      <p>
        The first release asked YouTube about six questions for every song, and tried the next song when one was refused. Soon after
        its first music, YouTube took my connection for a bot and stopped answering. All those questions may be why.
      </p>
      <p>
        The next version asks once for each song, looks up the next one only shortly before its turn, and stops when it meets a bot check. That passes the tests with the stand-in.
        Whether YouTube agrees is not proven yet, so it isn’t released.
      </p>
      <h2>Limits</h2>
      <p>
        hum reads the same private interface as the YouTube Music website, so a change there can break it. Songs that need an account or Premium don’t play. It has nothing to do
        with YouTube or Google.
      </p>
      <p>
        The <a href="https://github.com/wheezyturbo/hum/blob/main/tests/run.sh">tests</a> and the{' '}
        <a href="https://github.com/wheezyturbo/hum/blob/main/.github/workflows/ci.yml">pipeline</a> are both public.
      </p>
    </>
  ),
};
