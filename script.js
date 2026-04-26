const display = document.getElementById('display');
const startStopBtn = document.getElementById('startStop');
const lapBtn = document.getElementById('lap');
const resetBtn = document.getElementById('reset');
const lapList = document.getElementById('lapList');

let startTime = 0;
let elapsed = 0;
let rafId = null;
let running = false;
let laps = [];

function format(ms) {
  const centis = Math.floor(ms / 10) % 100;
  const secs   = Math.floor(ms / 1000) % 60;
  const mins   = Math.floor(ms / 60000);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(centis).padStart(2, '0')}`;
}

function tick() {
  elapsed = Date.now() - startTime;
  display.textContent = format(elapsed);
  rafId = requestAnimationFrame(tick);
}

function start() {
  startTime = Date.now() - elapsed;
  rafId = requestAnimationFrame(tick);
  running = true;
  startStopBtn.textContent = 'ストップ';
  startStopBtn.classList.add('running');
  lapBtn.disabled = false;
  resetBtn.disabled = false;
}

function stop() {
  cancelAnimationFrame(rafId);
  rafId = null;
  running = false;
  startStopBtn.textContent = 'スタート';
  startStopBtn.classList.remove('running');
  lapBtn.disabled = true;
}

function reset() {
  stop();
  elapsed = 0;
  laps = [];
  display.textContent = '00:00.00';
  lapList.innerHTML = '';
  resetBtn.disabled = true;
  lapBtn.disabled = true;
}

function recordLap() {
  laps.push(elapsed);
  renderLaps();
}

function renderLaps() {
  const times = laps.slice(1).map((t, i) => t - laps[i]);
  if (laps.length === 1) times.push(laps[0]);
  const min = times.length > 1 ? Math.min(...times) : null;
  const max = times.length > 1 ? Math.max(...times) : null;

  lapList.innerHTML = '';
  laps.forEach((_, i) => {
    const lapTime = i === 0 ? laps[0] : laps[i] - laps[i - 1];
    const li = document.createElement('li');
    const n = laps.length - i;

    if (times.length > 1) {
      if (lapTime === min) li.classList.add('lap-fastest');
      else if (lapTime === max) li.classList.add('lap-slowest');
    }

    li.innerHTML = `<span class="lap-label">ラップ ${n}</span><span class="lap-time">${format(lapTime)}</span>`;
    lapList.prepend(li);
  });
}

startStopBtn.addEventListener('click', () => running ? stop() : start());
lapBtn.addEventListener('click', recordLap);
resetBtn.addEventListener('click', reset);
