// Example runs for the run log.
// Dates are generated relative to today so the data always looks "recent".

function toDateString(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return toDateString(d);
}

// Returns an array of runs. `distanceKm` is in kilometres, `timeSeconds` is the
// total time in seconds, and `date` is a YYYY-MM-DD string.
export function getSeedRuns() {
  return [
    { id: 'run-1', date: daysAgo(10), distanceKm: 5, timeSeconds: 25 * 60 + 30 },
    { id: 'run-2', date: daysAgo(8), distanceKm: 10, timeSeconds: 58 * 60 + 20 },
    { id: 'run-3', date: daysAgo(4), distanceKm: 3, timeSeconds: 14 * 60 + 50 },
    { id: 'run-4', date: daysAgo(3), distanceKm: 8.2, timeSeconds: 47 * 60 + 30 },
    { id: 'run-5', date: daysAgo(1), distanceKm: 5, timeSeconds: 26 * 60 + 15 },
  ];
}
