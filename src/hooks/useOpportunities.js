import { useMemo, useState } from "react";
import { filterActive, sortByDeadline } from "../utils/dateUtils";

export default function useOpportunities(data = [], initialSearch = "") {
  const [search, setSearch] = useState(initialSearch);
  const [filter, setFilter] = useState("All");
  const [country, setCountry] = useState("All");
  const [showExpired, setShowExpired] = useState(false);

  // Re-sync `search` when the incoming initialSearch prop itself changes (e.g.
  // navigating to a new /search?q= URL), without fighting the user's own typing
  // in between. Adjusting state during render — rather than in an effect — avoids
  // an extra render pass. See https://react.dev/learn/you-might-not-need-an-effect
  const [prevInitialSearch, setPrevInitialSearch] = useState(initialSearch);
  if (initialSearch !== prevInitialSearch) {
    setPrevInitialSearch(initialSearch);
    setSearch(initialSearch);
  }

  // Distinct countries present in the active dataset, for the country filter dropdown.
  const countries = useMemo(() => {
    const set = new Set(data.map((item) => item.country).filter(Boolean));
    return Array.from(set).sort();
  }, [data]);

  const filtered = useMemo(() => {
    const active = filterActive(data, { includeExpired: showExpired });

    const searched = active.filter((item) => {
      const haystack = [item.title, item.country, item.organization]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = haystack.includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        (item.funding || "").toLowerCase().includes(filter.toLowerCase()) ||
        (item.level || "").toLowerCase().includes(filter.toLowerCase());

      const matchesCountry = country === "All" || item.country === country;

      return matchesSearch && matchesFilter && matchesCountry;
    });

    return sortByDeadline(searched);
  }, [search, data, filter, country, showExpired]);

  return {
    search,
    setSearch,
    filter,
    setFilter,
    country,
    setCountry,
    countries,
    filtered,
    showExpired,
    setShowExpired,
  };
}
