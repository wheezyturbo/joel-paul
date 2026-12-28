/* Every pupil on the page looks at the pointer, or at whichever letter is in trouble. */

const target = { x: 0, y: 0 };
let frame = 0;

export function lookAt(x: number, y: number) {
  target.x = x;
  target.y = y;
  frame ||= requestAnimationFrame(turn);
}

function turn() {
  frame = 0;
  // Read every box first and write afterwards, so the browser lays the page out once.
  const pupils = [...document.querySelectorAll<SVGElement>('.pupil')];
  const boxes = pupils.map((pupil) => (pupil.parentNode as Element).getBoundingClientRect());
  pupils.forEach((pupil, i) => {
    const box = boxes[i];
    if (!box.width || box.bottom < -50 || box.top > innerHeight + 50) return;
    const x = target.x - box.x - box.width / 2;
    const y = target.y - box.y - box.height / 2;
    const far = Math.hypot(x, y) || 1;
    const reach = Math.min(1, far / 60) * (pupil.classList.contains('big') ? 13 : 5.2);
    pupil.style.transform = `translate(${((x / far) * reach).toFixed(1)}px, ${((y / far) * reach).toFixed(1)}px)`;
  });
}
