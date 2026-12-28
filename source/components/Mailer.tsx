'use client';

import { useEffect, useRef, useState } from 'react';
import { MAIL } from '@/content/me';
import { calm } from '@/lib/motion';

const run = (el: Element, frames: Keyframe[], duration: number, easing = 'ease-in-out') => el.animate(frames, { duration, easing, fill: 'forwards' }).finished;

/** The letter as a link for the visitor's own email app. GitHub Pages only serves files, so nothing here can receive a form. */
function asMail(form: HTMLFormElement) {
  const words = new FormData(form);
  return `mailto:${MAIL}?subject=${encodeURIComponent('A letter from your portfolio')}&body=${encodeURIComponent(`${words.get('message')}\n\n${words.get('name')}\n${words.get('email')}`)}`;
}

/** A letter you can post: it folds itself up, grows legs and jumps down a hole. */
export function Mailer({ flyer, keeper }: { flyer: React.ReactNode; keeper: React.ReactNode }) {
  const form = useRef<HTMLFormElement>(null),
    sheet = useRef<HTMLDivElement>(null),
    told = useRef<HTMLDivElement>(null);
  const flyerRef = useRef<HTMLDivElement>(null),
    keeperRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<'writing' | 'folding' | 'posted'>('writing');
  const [link, setLink] = useState('');

  // Three strips of the same page, so the words are still on it while it folds.
  function strips() {
    const page = sheet.current!,
      height = page.offsetHeight / 3,
      typed = page.querySelectorAll<HTMLInputElement>('input, textarea');
    return [0, 1, 2].map((i) => {
      const strip = document.createElement('div'),
        front = document.createElement('div'),
        back = document.createElement('div'),
        copy = page.cloneNode(true) as HTMLDivElement;
      strip.className = 'fold';
      back.className = 'back';
      strip.style.cssText = `top:${i * height}px;height:${height + 0.5}px;transform-origin:50% ${i ? 0 : 100}%;z-index:${[6, 4, 5][i]}`;
      copy.inert = true;
      copy.style.top = `${-i * height}px`;
      copy.querySelectorAll<HTMLInputElement>('input, textarea').forEach((field, n) => {
        field.value = typed[n].value;
        field.removeAttribute('name');
        field.removeAttribute('id');
      });
      copy.querySelector('textarea')!.style.height = `${page.querySelector('textarea')!.offsetHeight}px`;
      front.append(copy);
      strip.append(front, back);
      form.current!.append(strip);
      return strip;
    });
  }

  async function foldAway() {
    const mailer = form.current!,
      envelope = flyerRef.current!,
      [top, middle, bottom] = strips();
    mailer.classList.add('gone');
    await run(bottom, [{ transform: 'rotateX(0)' }, { transform: 'rotateX(179deg)' }], 420);
    await run(top, [{ transform: 'rotateX(0)' }, { transform: 'rotateX(-179deg) translateZ(-1px)' }], 420);
    // Swap the folded page for the envelope, in the same place.
    const start = -(mailer.offsetHeight - middle.offsetTop - middle.offsetHeight / 2) + 110;
    middle.remove();
    // Fading flattens the strips, so only their blank backs may be left by now.
    for (const strip of [top, bottom]) {
      strip.firstChild!.remove();
      (strip.firstChild as HTMLElement).style.cssText = 'transform:none;backface-visibility:visible';
      run(
        strip,
        [
          { opacity: 1, scale: '1' },
          { opacity: 0, scale: '.45' },
        ],
        170,
      ).then(() => strip.remove());
    }
    envelope.style.visibility = 'visible';
    envelope.classList.add('up');
    await run(
      envelope,
      [
        { transform: `translateY(${start}px) scale(2, .4)` },
        { transform: `translateY(${start}px) scale(.85, 1.2)`, offset: 0.4 },
        { transform: `translateY(${start}px) scale(1.06, .95)`, offset: 0.7 },
        { transform: `translateY(${start}px)` },
      ],
      460,
      'ease-out',
    );
    await run(
      envelope,
      [
        { transform: `translateY(${start}px)`, easing: 'ease-out' },
        { transform: `translateY(${start - 60}px) rotate(-10deg)`, offset: 0.35, easing: 'ease-in' },
        { transform: 'translateY(150%) rotate(8deg)' },
      ],
      760,
    );
    envelope.style.visibility = 'hidden';
    envelope.classList.remove('up');
  }

  async function post(event: React.FormEvent) {
    event.preventDefault();
    if (stage !== 'writing') return;
    const href = asMail(form.current!);
    setStage('folding');
    setLink(href);
    location.href = href;
    if (!calm()) await foldAway().catch(() => {});
    form.current?.querySelectorAll('.fold').forEach((strip) => strip.remove());
    form.current?.classList.remove('gone');
    setStage('posted');
  }

  useEffect(() => {
    if (stage !== 'posted') return;
    told.current?.focus({ preventScroll: true });
    told.current?.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
    const someone = keeperRef.current;
    if (!someone) return;
    someone.style.visibility = 'visible';
    if (!calm())
      run(someone, [{ transform: 'translateY(105%)' }, { transform: 'translateY(-14%) scaleY(1.08)', offset: 0.6 }, { transform: 'translateY(20%)' }], 640, 'ease-out').catch(
        () => {},
      );
    return () => {
      someone.style.visibility = 'hidden';
    };
  }, [stage]);

  function again() {
    const { message } = form.current!.elements as unknown as { message: HTMLTextAreaElement };
    message.value = '';
    setStage('writing');
    requestAnimationFrame(() => message.focus());
  }

  return (
    <form className={`mailer${stage === 'posted' ? ' done' : ''}`} ref={form} action={`mailto:${MAIL}`} method="POST" encType="text/plain" onSubmit={post}>
      <div className="sheet" ref={sheet}>
        <label className="dear" htmlFor="message">
          Dear Joel,
        </label>
        <textarea id="message" name="message" rows={6} required maxLength={5000} placeholder="We’re looking for someone who…" />
        <div className="sign">
          <label>
            From
            <input name="name" required maxLength={100} autoComplete="name" />
          </label>
          <label>
            Write back to
            <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@example.com" />
          </label>
        </div>
        <button className="stamp" type="submit" disabled={stage !== 'writing'}>
          Post it
        </button>
      </div>
      <div className="told" ref={told} tabIndex={-1} role="status">
        {stage === 'posted' && (
          <>
            <h2>Nearly there!</h2>
            <p>Your letter should be waiting in your email app. Press send there and it’s on its way to Joel.</p>
            <div>
              <a href={link}>Open it again</a>
              <button className="stamp" type="button" onClick={again}>
                Write another
              </button>
            </div>
          </>
        )}
      </div>
      <div className="drop" aria-hidden>
        <div className="flyer" ref={flyerRef}>
          {flyer}
        </div>
        <div className="keeper" ref={keeperRef}>
          {keeper}
        </div>
      </div>
      <svg className="hole" viewBox="0 0 300 60" aria-hidden>
        <path d="M4 32 L40 12 L120 3 L214 5 L272 16 L297 34 L258 50 L160 58 L62 53Z" fill="#c9718f" />
        <path d="M20 33 L52 18 L124 10 L212 12 L262 21 L281 34 L250 46 L160 52 L68 48Z" fill="#1d1220" />
      </svg>
    </form>
  );
}
