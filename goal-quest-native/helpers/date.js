export function formatDate(date) {
  // date: 2025-03-25T00:00:00.000Z
  const dateObj = new Date(date);
  const formattedDate = dateObj.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  return formattedDate;
}

export function getDateString(date) {
  // date: 2025-03-25T00:00:00.000Z
  return date.split('T')[0];
}
