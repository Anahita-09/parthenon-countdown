function getNextTargetDate() {
  const now = new Date();
  const currentYear = now.getFullYear();

  // Nov 14, 4:00 PM EST is always UTC-05:00 on that date
  const targetThisYear = new Date(`${currentYear}-11-14T16:00:00-05:00`);
  if (now.getTime() <= targetThisYear.getTime()) {
    return targetThisYear;
  }
  return new Date(`${currentYear + 1}-11-14T16:00:00-05:00`);
}

function pad2(value) {
  return String(value).padStart(2, '0');
}

function updateCountdown() {
  const now = new Date();
  if (!window.__targetDate) {
    window.__targetDate = getNextTargetDate();
  }

  let diffMs = window.__targetDate.getTime() - now.getTime();

  if (diffMs <= 0) {
    // Recompute the next occurrence once we pass the moment
    window.__targetDate = getNextTargetDate();
    diffMs = window.__targetDate.getTime() - now.getTime();
  }

  const msPerSecond = 1000;
  const msPerMinute = 60 * msPerSecond;
  const msPerHour = 60 * msPerMinute;
  const msPerDay = 24 * msPerHour;

  const days = Math.floor(diffMs / msPerDay);
  const hours = Math.floor((diffMs % msPerDay) / msPerHour);
  const minutes = Math.floor((diffMs % msPerHour) / msPerMinute);
  const seconds = Math.floor((diffMs % msPerMinute) / msPerSecond);

  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  if (daysEl) daysEl.textContent = String(days);
  if (hoursEl) hoursEl.textContent = pad2(hours);
  if (minutesEl) minutesEl.textContent = pad2(minutes);
  if (secondsEl) secondsEl.textContent = pad2(seconds);

  // Minimal UI: no extra subtext/emoji
}

// Kick off
document.addEventListener('DOMContentLoaded', () => {
  window.__targetDate = getNextTargetDate();
  updateCountdown();
  setInterval(updateCountdown, 1000);
});


