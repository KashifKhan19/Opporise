// Central place for all "is this deadline still valid" logic.
// Every page that shows opportunities should filter/sort through here
// so an expired listing never gets shown as if it's still open.

export function getDeadlineStatus(deadline) {
  if (!deadline || typeof deadline !== "string") {
    return { expired: false, label: "Ongoing", urgent: false, diffDays: null };
  }

  const normalized = deadline.trim().toLowerCase();
  if (normalized === "ongoing" || normalized === "open" || normalized === "rolling") {
    return { expired: false, label: deadline, urgent: false, diffDays: null };
  }

  const deadlineDate = new Date(deadline);
  if (isNaN(deadlineDate.getTime())) {
    // Not a parseable date (e.g. free text) — treat as non-expiring rather than crash.
    return { expired: false, label: deadline, urgent: false, diffDays: null };
  }

  const now = new Date();
  const diffDays = Math.ceil((deadlineDate - now) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { expired: true, label: "Deadline passed", urgent: false, diffDays };
  }

  if (diffDays <= 7) {
    return {
      expired: false,
      urgent: true,
      diffDays,
      label: diffDays === 0 ? "Closes today" : `Closing in ${diffDays} day${diffDays === 1 ? "" : "s"}`,
    };
  }

  return { expired: false, urgent: false, diffDays, label: deadline };
}

export function isExpired(deadline) {
  return getDeadlineStatus(deadline).expired;
}

// Expired items sink to the bottom instead of being mixed in with live ones.
export function sortByDeadline(items) {
  return [...items].sort((a, b) => {
    const aExpired = isExpired(a.deadline);
    const bExpired = isExpired(b.deadline);
    if (aExpired !== bExpired) return aExpired ? 1 : -1;
    return 0;
  });
}

// Default behaviour across the site: hide expired listings entirely.
// Pass includeExpired: true only where you deliberately want to show them
// (e.g. an admin/review view).
export function filterActive(items = [], { includeExpired = false } = {}) {
  if (includeExpired) return items;
  return items.filter((item) => !isExpired(item.deadline));
}
