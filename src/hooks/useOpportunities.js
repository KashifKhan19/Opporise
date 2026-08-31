import { useEffect, useMemo, useState } from "react";
import { filterActive, sortByDeadline } from "../utils/dateUtils";

export default function useOpportunities(data = [], initialSearch = "") {
  const [search, setSearch] = useState(initialSearch);
  const [filter, setFilter] = useState("All");
  const [showExpired, setShowExpired] = useState(false);

  useEffect(() => {
    setSearch(initialSearch);
  }, [initialSearch]);

  const filtered = useMemo(() => {
    const active = filterActive(data, { includeExpired: showExpired });

    const searched = active.filter((item) => {
      // Guard every field — a missing country/organization used to crash this page.
      const haystack = [item.title, item.country, item.organization]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = haystack.includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        (item.funding || "").toLowerCase().includes(filter.toLowerCase()) ||
        (item.level || "").toLowerCase().includes(filter.toLowerCase());

      return matchesSearch && matchesFilter;
    });

    return sortByDeadline(searched);
  }, [search, data, filter, showExpired]);

  return { search, setSearch, filter, setFilter, filtered, showExpired, setShowExpired };
}
