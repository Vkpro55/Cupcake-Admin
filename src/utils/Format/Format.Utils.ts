// Built once, not per render. en-IN groups as 1,23,456.
export const countFormat = new Intl.NumberFormat('en-IN')

// "12 Mar 2025". UTC because joinedOn is a plain date: in local time, '2025-03-12' (read as UTC
// midnight) would show as 11 Mar west of Greenwich.
export const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})
