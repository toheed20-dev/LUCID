/** Dates are formatted in UTC so server and client render identical text during hydration. */
export function formatDate(iso: string): string {
  if (!iso) return 'Date unavailable';

  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) {
    return 'Date unavailable';
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatDateTime(iso: string): string {
  const date = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(iso));
  const time = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC',
  }).format(new Date(iso));
  return `${date} · ${time} UTC`;
}

export function formatReadingTime(minutes: number): string {
  return `${minutes} min read`;
}

export function getDomainHue(domain: string): number {
  let hash = 0;
  for (let index = 0; index < domain.length; index += 1) {
    hash = (hash * 31 + domain.charCodeAt(index)) % 360;
  }
  return hash;
}

export function getDateKey(iso: string): string {
  return iso.slice(0, 10);
}
