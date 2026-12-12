import { getCountdown } from './countdown.js';

const fields = ['days', 'hours', 'minutes', 'seconds'];
const elements = Object.fromEntries(fields.map(key => [key, document.getElementById(key)]));
let finishedState = false;
let tickTimer;

function render() {
  const remaining = getCountdown();
  for (const key of fields) {
    const value = String(remaining[key]).padStart(2, '0');
    if (elements[key].textContent !== value) elements[key].textContent = value;
  }
  if (remaining.finished && !finishedState) {
    finishedState = true;
    document.body.classList.add('is-finished');
    document.getElementById('eyebrow').textContent = 'وصلنا لليوم اللي استنيناه';
    document.getElementById('hero-title').innerHTML = 'وبدأت حكايتنا<span class="title-last">سوا… <em>لكل العمر</em></span>';
    document.getElementById('hero-description').textContent = 'يا رب أيامنا مودة، ورحمة، وفرحة تكمل بينا.';
    document.getElementById('countdown-heading').textContent = '٢٠ مارس ٢٠٢٧ — بداية أجمل حكاية';
    document.getElementById('end-note').textContent = 'الانتظار خلص… والحلو لسه بيبدأ.';
    document.getElementById('announcement').textContent = 'وصلنا ليوم فرحنا، ٢٠ مارس ٢٠٢٧. وبدأت حكايتنا سوا.';
    document.querySelector('.vow p').innerHTML = 'حكاية اتكتبت بالحب…<span>ويا رب تكمل بالمودة والرحمة.</span>';
  }
  if (!remaining.finished) tickTimer = window.setTimeout(render, 1000 - (Date.now() % 1000) + 15);
}

render();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    window.clearTimeout(tickTimer);
    render();
  }
});
window.addEventListener('pageshow', () => {
  window.clearTimeout(tickTimer);
  render();
});

const dialog = document.getElementById('love-letter');
const openLetter = document.getElementById('letter-button');
const closeLetter = document.getElementById('close-letter');
openLetter.addEventListener('click', () => dialog.showModal());
closeLetter.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
dialog.addEventListener('close', () => openLetter.focus({ preventScroll: true }));

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const container = document.getElementById('petals');
  for (let i = 0; i < 12; i++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.setProperty('--left', `${(i * 8.9 + 2) % 100}%`);
    petal.style.setProperty('--duration', `${22 + (i % 5) * 3}s`);
    petal.style.setProperty('--delay', `${-i * 3.4}s`);
    container.appendChild(petal);
  }
}
