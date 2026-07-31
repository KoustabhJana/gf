/**
 * Compute the time elapsed since a given date, with live updates.
 * Returns years, months, days, hours, minutes, seconds.
 */
export function useCountdown(startDate: string) {
  const startDateTime = new Date(startDate);
  const start = startDateTime.getTime();

  const compute = () => {
    const now = new Date();
    let diff = Math.max(now.getTime() - start, 0);

    const seconds = Math.floor(diff / 1000) % 60;
    const minutes = Math.floor(diff / (1000 * 60)) % 60;
    const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;

    let years = now.getFullYear() - startDateTime.getFullYear();
    let months = now.getMonth() - startDateTime.getMonth();
    let days = now.getDate() - startDateTime.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    return { years, months, days, hours, minutes, seconds };
  };

  return compute;
}
