import { Phone } from '@/components/art/toys/phone';
import type { Project } from './types';

export const peridotKernel: Project = {
  slug: 'peridot-kernel',
  name: 'Peridot kernel',
  shows: 'Release checks in CI',
  card: 'On this phone, a new kernel can compile perfectly and still never start. So this build puts five checks between the compiler and the download.',
  proven: 'All 41,036 driver connections match an official build, and the kernel starts in an emulator.',
  open: 'It hasn’t been started on a real phone.',
  links: [{ label: 'See the code', href: 'https://github.com/wheezyturbo/peridot-kernel' }],
  toy: { kind: 'phone', poke: 'Throw a bad kernel at the phone', art: <Phone /> },

  title: 'A kernel build that refuses to break the phone',
  lead: 'On this phone, a new kernel can compile perfectly and still never start. So this build puts five checks between the compiler and the download, and one of them has caught 5,686 broken connections from a single setting.',
  pageTitle: 'A kernel build that refuses to break the phone | Joel Paul',
  description: 'Case study: a reproducible Android kernel pipeline with five release checks, pinned inputs, emulator boot tests and driver compatibility checks in CI.',
  builtWith: 'Python, Bash, GitHub Actions, QEMU, Linux',
  facts: [
    ['Status', 'Builds and passes in CI. Not yet started on a phone.'],
    ['Code', <a href="https://github.com/wheezyturbo/peridot-kernel">Peridot kernel on GitHub</a>],
  ],
  body: (
    <>
      <h2>The problem</h2>
      <p>
        The Poco F6 keeps its display, touch, storage and camera drivers outside the kernel. They come ready-made with the phone’s software. Replace the kernel and those same
        drivers have to load into the new one.
      </p>
      <p>
        Each driver carries a checksum for every kernel function it uses. If one checksum differs, the driver is refused, and a phone without its display or storage driver restarts
        forever. The compiler can’t warn you, because nothing is wrong with the code.
      </p>
      <h2>What that looks like</h2>
      <p>
        To test the checks, one build turned on <code>CGROUP_PIDS</code>, an option already known to break this phone. It compiled without an error or a warning. The checker then
        found that 5,686 of 15,618 checksums had changed, and nothing was packaged.
      </p>
      <h2>The five checks</h2>
      <ol>
        <li>
          <b>Configuration</b> Compares the settings with the phone’s own kernel. Any difference that isn’t on a short approved list fails the build.
        </li>
        <li>
          <b>Interface</b> Compares every checksum with a recorded baseline, and with the real driver files when they are supplied.
        </li>
        <li>
          <b>Image</b> Confirms the file is a valid kernel for this chip, fits its partition and carries the right version.
        </li>
        <li>
          <b>Boot</b> Starts the kernel in QEMU. A crash, a hang or an output marker from an older run is a failure.
        </li>
        <li>
          <b>Package</b> Confirms the installer accepts only this phone and writes only the boot partition.
        </li>
      </ol>
      <h2>Rules that keep it honest</h2>
      <ul>
        <li>A check with a missing input is reported as skipped, never as passed.</li>
        <li>Every outside source is pinned to a full commit hash, and the build confirms the hash after fetching.</li>
        <li>Every check is itself tested with a deliberately broken input, so a pass means something.</li>
      </ul>
      <h2>Results</h2>
      <p>
        For the LineageOS version, CI compared the kernel with all 768 driver files from an official build. All 41,036 imports matched. The version for Xiaomi’s own software passed
        29 checks and skipped two, because Xiaomi’s driver files have to be supplied by hand.
      </p>
      <h2>What is not proven</h2>
      <p>
        No build has run on a real phone. The emulator has none of the phone’s hardware, so it shows that the kernel starts, not that the phone does. The{' '}
        <a href="https://github.com/wheezyturbo/peridot-kernel/blob/main/docs/VERIFICATION.md">verification log</a> lists every run, and the{' '}
        <a href="https://github.com/wheezyturbo/peridot-kernel/blob/main/docs/DESIGN.md">design notes</a> explain each tweak that was left out.
      </p>
    </>
  ),
};
