import { Cans } from '@/components/art/toys/cans';
import type { Project } from './types';

export const cans: Project = {
  slug: 'cans',
  name: 'cans',
  shows: 'An undocumented protocol',
  card: 'A control panel for my Sony headphones that lives in a terminal, in place of the phone app. Noise cancelling, equalizer, battery and connected devices, with vim keys and no account.',
  proven: 'All 43 checks pass against a simulated headset, down to the bytes it has to receive.',
  open: 'It hasn’t been tried on real headphones yet. Mac and Windows aren’t proven either.',
  links: [{ label: 'See the code', href: 'https://github.com/wheezyturbo/cans' }],
  toy: { kind: 'cans', poke: 'Switch on noise cancelling', art: <Cans /> },

  title: 'Talking to headphones that come without a manual',
  lead: 'cans is a control panel for the Sony WH-CH720N in a terminal, in place of Sony’s phone app. Sony doesn’t document how the two talk, so every byte has to be checked some other way.',
  pageTitle: 'cans: a terminal control panel for Sony headphones, in C',
  description: 'How cans, an open source control panel in C, speaks the undocumented protocol of Sony’s WH-CH720N headphones, and what is not proven yet.',
  builtWith: 'C, Bluetooth, Python for the simulated headset, GitHub Actions',
  facts: [
    ['Status', 'Runs on Linux against a simulated headset. No release yet.'],
    ['Licence', 'MIT'],
    ['Code', <a href="https://github.com/wheezyturbo/cans">cans on GitHub</a>],
  ],
  body: (
    <>
      <h2>The problem</h2>
      <p>
        The settings of these headphones live in a phone app. A laptop can play music to them, but it can’t switch noise cancelling or change the equalizer. The headphones take
        those commands over Bluetooth, in a protocol that Sony doesn’t publish.
      </p>
      <p>
        Other people have worked much of it out, above all in <a href="https://github.com/mos9527/SonyHeadphonesClient">SonyHeadphonesClient</a> and{' '}
        <a href="https://github.com/skaka/sony-headphones-linux">sony-headphones-linux</a>. cans builds on what they found.
      </p>
      <h2>What happens to a command</h2>
      <ol>
        <li>
          <b>Wrap it</b> The command gets a length and a checksum, and bytes that would look like the start or end of a message are escaped.
        </li>
        <li>
          <b>Send one</b> Only one message is ever on its way. The next waits until the headphones confirm it.
        </li>
        <li>
          <b>Try again</b> With no answer within a second, it is sent again. After three tries, cans tells you and reads the settings back.
        </li>
        <li>
          <b>Skip the stale ones</b> Dragging a slider makes dozens of commands. A newer value replaces the one still waiting, so the headphones never fall behind.
        </li>
      </ol>
      <p>When it connects, cans asks the headphones what they support, and shows only that.</p>
      <h2>One program, three systems</h2>
      <p>
        Bluetooth and terminals work differently on Linux, macOS and Windows. Each system has its own small file, and the panel never needs to know which one it runs on. The same
        commands also work from a shell, so <code>cans mode nc</code> can sit on a key.
      </p>
      <h2>How it is checked</h2>
      <ul>
        <li>A small Python program plays the headset. It rejects a wrong length or checksum and writes down every command it receives.</li>
        <li>The tests run the real panel in a real terminal, press keys, click, and compare those bytes with the ones they expect.</li>
        <li>They also drop the connection, stop answering, and shrink the window to a single character.</li>
      </ul>
      <h2>What is not proven</h2>
      <p>
        A simulated headset only knows what its author knew. cans hasn’t been tried on real headphones yet, and that is the test that counts. The Mac version hasn’t been built on a Mac,
        and the Windows version has only run under Wine.
      </p>
      <p>Firmware updates are left out on purpose, because a failed one can ruin the headphones. cans has nothing to do with Sony.</p>
      <p>
        The <a href="https://github.com/wheezyturbo/cans/blob/main/tests/headset.py">simulated headset</a> and the{' '}
        <a href="https://github.com/wheezyturbo/cans/blob/main/tests/run.sh">tests</a> are both public.
      </p>
    </>
  ),
};
