import { Show } from '@/components/art/toys/show';
import type { Project } from './types';

export const secondShow: Project = {
  slug: 'second-show',
  name: 'Second Show',
  shows: 'Measured against a rival',
  card: 'An Android video player that leaves the picture alone. Films go from the phone’s video chip straight to the screen, and FFmpeg or mpv steps in by itself when the chip can’t play one.',
  proven: 'In one run each, 0.2.0 used less processor time than mpvEx on all four Android versions.',
  open: 'Those were virtual phones. It hasn’t run on a real one yet.',
  links: [
    { label: 'Download it', href: 'https://github.com/wheezyturbo/second-show/releases/latest' },
    { label: 'See the code', href: 'https://github.com/wheezyturbo/second-show' },
  ],
  toy: { kind: 'show', poke: 'Start the film', art: <Show /> },

  title: 'A video player that leaves the picture alone',
  lead: 'Films go from the phone’s video chip straight to the screen, with nothing redrawn on the way. When the chip can’t play one, FFmpeg or mpv takes over from the same second.',
  pageTitle: 'Second Show: an Android video player that leaves the picture alone',
  description: 'How Second Show, an open source Android video player, sends films from the video chip straight to the screen, and what is not proven yet.',
  builtWith: 'Kotlin, Jetpack Compose, Media3, FFmpeg, mpv, GitHub Actions',
  facts: [
    ['Status', '0.2.0 is out. Tested on virtual phones, not on a real one yet.'],
    ['Licence', 'GPL 3.0 or later'],
    ['Get it', <a href="https://github.com/wheezyturbo/second-show/releases/latest">Newest release</a>],
    ['Code', <a href="https://github.com/wheezyturbo/second-show">Second Show on GitHub</a>],
  ],
  body: (
    <>
      <h2>The problem</h2>
      <p>
        mpvEx, the open source player this one is measured against, redraws every frame with the graphics chip before it reaches the screen. That makes filters possible, but it’s
        more work, and HDR can get lost on the way. Second Show lets the phone’s video chip put frames on the screen by itself.
      </p>
      <p>The catch is that a chip only knows some kinds of film. The rest still have to play, without asking you to pick a decoder.</p>
      <h2>What happens to a film</h2>
      <ol>
        <li>
          <b>The video chip</b> It decodes the film and puts it straight on the screen. HDR10 and HLG pass through as they are.
        </li>
        <li>
          <b>Android, in software</b> It takes over when the chip doesn’t know the format.
        </li>
        <li>
          <b>FFmpeg, in the app</b> If decoding still fails, FFmpeg carries on from the same second. If only the sound fails, the picture stays with the chip.
        </li>
        <li>
          <b>mpv, for the rest</b> It plays the odd ones, like WMV, MJPEG and old Flash video.
        </li>
      </ol>
      <h2>What the comparison showed</h2>
      <p>
        A script plays the same film in Second Show and in mpvEx on virtual phones. In one run each, version 0.2.0 used less processor time on all four Android versions: 6.5
        seconds against 11.4 on Android 14, and 11.8 against 18 on Android 9.
      </p>
      <p>
        It didn’t win everything. On Android 14, mpvEx opened about half a second quicker. And one run is little: the same test a day earlier gave quite different times for both
        apps.
      </p>
      <p>On virtual Android 12, an HDR10 film reached the screen still marked as HDR10.</p>
      <h2>Rules that keep it honest</h2>
      <ul>
        <li>The comparison is a script in the repository, so anyone can run it again.</li>
        <li>The app shows which decoder is playing and how many frames were dropped.</li>
        <li>The README says when mpvEx is the better choice.</li>
      </ul>
      <h2>What is not proven</h2>
      <p>
        None of this has run on a real phone. Virtual phones have no real video chip and no battery, so the numbers don’t say how long a real battery would last. They can’t show
        whether HDR colours come out right either, and an HDR film that FFmpeg has to play can look flat on an ordinary screen.
      </p>
      <p>
        The <a href="https://github.com/wheezyturbo/second-show/blob/main/tools/compare.sh">comparison script</a> and the{' '}
        <a href="https://github.com/wheezyturbo/second-show/blob/main/.github/workflows/build.yml">test pipeline</a> are both public.
      </p>
    </>
  ),
};
