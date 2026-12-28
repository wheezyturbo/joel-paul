import { Camera } from '@/components/art/toys/camera';
import type { Project } from './types';

export const halflight: Project = {
  slug: 'halflight',
  name: 'Halflight',
  shows: 'Signed, self-testing releases',
  card: 'A video camera for Android that updates itself. Every test run also tries to sneak in a fake update signed with the wrong key, to make sure the app says no.',
  proven: 'On every push it films on seven virtual phones and has to refuse the forged update.',
  open: 'True frame rates, 4K and heat still need a real phone.',
  links: [{ label: 'See the code', href: 'https://github.com/wheezyturbo/halflight' }],
  toy: { kind: 'camera', poke: 'Take a photo', art: <Camera /> },

  title: 'Every build tries to install a forged update',
  lead: 'A video camera for Android that updates itself. Every test run also tries to sneak in a fake update signed with the wrong key, to make sure the app says no.',
  pageTitle: 'Every build tries to install a forged update | Joel Paul',
  description: 'Case study: the release pipeline behind an open source Android camera, with signed updates, a forged update in CI and film tests on virtual phones.',
  builtWith: 'Kotlin, OpenGL, Bash, GitHub Actions',
  facts: [
    ['Status', 'Tested on virtual phones. 4K, 10-bit and heat still need real ones.'],
    ['Code', <a href="https://github.com/wheezyturbo/halflight">Halflight on GitHub</a>],
  ],
  body: (
    <>
      <h2>The problem</h2>
      <p>
        Halflight is installed from GitHub, not from an app store, so it has to update itself. An app that installs its own updates is a way in for an attacker. It also has to film
        on phones that nobody on the project owns.
      </p>
      <h2>What happens on every push</h2>
      <ol>
        <li>
          <b>Build</b> Unit tests run, then the app is built.
        </li>
        <li>
          <b>Make a real update and a forged one</b> The pipeline creates two new signing keys. One signs a genuine newer version. The other signs a forgery.
        </li>
        <li>
          <b>Test on seven virtual phones</b> The app opens, films, stops and tries to update. The tests fail if it accepts the forgery.
        </li>
        <li>
          <b>Keep the evidence</b> The app, logs and test pictures are saved after each run.
        </li>
      </ol>
      <h2>What a release needs</h2>
      <p>
        Pushing a version tag starts a release, and the pipeline stops it unless three things are true. The signing key is present, that exact commit has passed its tests, and the
        tag matches the version inside the app.
      </p>
      <h2>What the app accepts</h2>
      <p>
        The note that announces an update is treated as hostile. It has a size limit, every field has to match a strict pattern, and it can only name a file in its own release. The
        download must match the size and SHA-256 hash in the note, and must be signed with the project’s key.
      </p>
      <p>Test builds use a key that is public on purpose, so anyone can build the app. Releases use a private key that takes over from it.</p>
      <h2>What is not proven</h2>
      <p>
        A virtual phone is slow and has no 10-bit recording. True frame rates, 4K, lens stabilisation and heat still need a real phone. The app has its own phone check that records
        a few seconds in each mode and writes down what really happened.
      </p>
      <p>
        The <a href="https://github.com/wheezyturbo/halflight/blob/main/.github/workflows/build.yml">test pipeline</a> and the{' '}
        <a href="https://github.com/wheezyturbo/halflight/blob/main/.github/workflows/release.yml">release pipeline</a> are both public.
      </p>
    </>
  ),
};
