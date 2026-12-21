// Default Target: 1st Ramadan 1448 AH in Pakistan (Monday, Feb 8, 2027 00:00 PKT)
let targetTimestamp = new Date('2027-02-08T00:00:00+05:00').getTime();

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const countdownGrid = document.getElementById('countdown-grid');
const arrivedEl = document.getElementById('ramadan-arrived');
const pktClockEl = document.getElementById('pkt-clock');
const targetDateLabel = document.getElementById('target-date-label');

// Toggle between Feb 8 and Feb 9 (moon sighting flexibility)
function setTargetDate(isoString, label) {
  targetTimestamp = new Date(isoString).getTime();
  targetDateLabel.textContent = label;

  const btn8 = document.getElementById('btn-feb8');
  const btn9 = document.getElementById('btn-feb9');

  if (isoString.includes('02-08')) {
    btn8.className = 'px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all bg-gold-500 text-night shadow';
    btn9.className = 'px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all text-emerald-100/80 hover:text-white';
  } else {
    btn9.className = 'px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all bg-gold-500 text-night shadow';
    btn8.className = 'px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all text-emerald-100/80 hover:text-white';
  }

  updateCountdown();
}

function pad(num) {
  return String(num).padStart(2, '0');
}

function updateCountdown() {
  const now = Date.now();
  const distance = targetTimestamp - now;

  // Live PKT Clock
  const pktTime = new Intl.DateTimeFormat('en-PK', {
    timeZone: 'Asia/Karachi',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(new Date(now));
  pktClockEl.textContent = pktTime;

  if (distance <= 0) {
    countdownGrid.classList.add('hidden');
    arrivedEl.classList.remove('hidden');
    return;
  }

  countdownGrid.classList.remove('hidden');
  arrivedEl.classList.add('hidden');

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  daysEl.textContent = pad(days);
  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);
}

// Rotating Duas / Verses
const duas = [
  {
    arabic: 'اللَّهُمَّ بَلِّغْنَا رَمَضَانَ',
    translation: '"O Allah, allow us to reach the month of Ramadan."',
  },
  {
    arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ',
    translation: '"O you who have believed, decreed upon you is fasting..." (Quran 2:183)',
  },
  {
    arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    translation: '"O Allah, You are Forgiving and love forgiveness, so forgive me."',
  },
  {
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً',
    translation: '"Our Lord, give us in this world that which is good and in the Hereafter that which is good." (Quran 2:201)',
  },
];

let currentDuaIndex = 0;
function nextDua() {
  currentDuaIndex = (currentDuaIndex + 1) % duas.length;
  document.getElementById('dua-arabic').textContent = duas[currentDuaIndex].arabic;
  document.getElementById('dua-translation').textContent = duas[currentDuaIndex].translation;
}

// Twinkling Stars Background Canvas
const canvas = document.getElementById('stars-canvas');
const ctx = canvas.getContext('2d');
let stars = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = Array.from({ length: 85 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height * 0.75,
    radius: Math.random() * 1.6 + 0.3,
    alpha: Math.random(),
    speed: Math.random() * 0.015 + 0.005,
  }));
}

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const s of stars) {
    s.alpha += s.speed;
    if (s.alpha > 1 || s.alpha < 0.15) s.speed *= -1;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(253, 230, 138, ${s.alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(animateStars);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
animateStars();

// Initialize Countdown
updateCountdown();
setInterval(updateCountdown, 1000);