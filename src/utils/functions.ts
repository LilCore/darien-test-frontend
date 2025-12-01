import { Booking } from '@/types/bookingTypes';

export const timeToMinutes = (t?: string) => {
  if (!t) return NaN;
  const m = t.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (m)
    return Number(m[1]) * 60 + Number(m[2]) + (m[3] ? Number(m[3]) / 60 : 0);
  // try parsing as full time/datetime
  const parsed = Date.parse(t.includes('T') ? t : `1970-01-01T${t}`);
  if (!isNaN(parsed)) {
    const d = new Date(parsed);
    return d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60;
  }
  return NaN;
};

export const dateValue = (d?: string) => {
  if (!d) return NaN;
  let parsed: number;
  // If value is a date-only string like "YYYY-MM-DD", construct a local Date
  // (so we don't get a UTC midnight that shifts the displayed day in some timezones)
  if (/^\d{4}-\d{2}-\d{2}$/.test(d)) {
    const [y, m, day] = d.split('-').map(Number);
    parsed = new Date(y, m - 1, day).getTime();
  } else {
    parsed = Date.parse(d);
  }
  return isNaN(parsed) ? NaN : parsed;
};

export const sortBookings = (a: Booking, b: Booking) => {
  const da = dateValue(a.date);
  const db = dateValue(b.date);
  if (!isNaN(da) && !isNaN(db) && da !== db) return da - db;
  if (isNaN(da) && !isNaN(db)) return 1;
  if (!isNaN(da) && isNaN(db)) return -1;
  const dateCmp = (a.date || '').localeCompare(b.date || '');
  if (dateCmp !== 0) return dateCmp;

  const sa = timeToMinutes(a.startTime);
  const sb = timeToMinutes(b.startTime);
  if (!isNaN(sa) && !isNaN(sb) && sa !== sb) return sa - sb;
  if (isNaN(sa) && !isNaN(sb)) return 1;
  if (!isNaN(sa) && isNaN(sb)) return -1;
  const startCmp = (a.startTime || '').localeCompare(b.startTime || '');
  if (startCmp !== 0) return startCmp;

  const ea = timeToMinutes(a.endTime);
  const eb = timeToMinutes(b.endTime);
  if (!isNaN(ea) && !isNaN(eb) && ea !== eb) return ea - eb;
  if (isNaN(ea) && !isNaN(eb)) return 1;
  if (!isNaN(ea) && isNaN(eb)) return -1;
  return (a.endTime || '').localeCompare(b.endTime || '');
};

export const isDateNowOrLater = (date: string, time: string) => {
  const todayDate = new Date();
  // todayDate.setHours(0, 0, 0, 0);
  const todayMs = todayDate.getTime();

  let d = 0;
  if (/^\d{4}-\d{2}-\d{2}$/.test(date) && time) {
    const tm = time.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
    if (tm) {
      const [y, mo, day] = date.split('-').map(Number);
      const hh = Number(tm[1]);
      const mins = Number(tm[2]);
      const secs = tm[3] ? Number(tm[3]) : 0;
      d = new Date(y, mo - 1, day, hh, mins, secs).getTime();
      // date = combined.toISOString();
    }
  }

  // const d = dateValue(date);
  // keep items with invalid/unparseable dates, but drop any with a valid date before today
  return d >= todayMs;
};
