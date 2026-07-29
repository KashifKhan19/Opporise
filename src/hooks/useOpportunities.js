import { useEffect, useMemo, useState } from "react";

export default function useOpportunities(data = [], initialSearch = "") {
  const [search, setSearch] = useState(initialSearch);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    setSearch(initialSearch);
  }, [initialSearch]);

  const filtered = useMemo(() => {
    return data.filter((item) => {
      const matchesSearch = (
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.country.toLowerCase().includes(search.toLowerCase()) ||
        item.organization.toLowerCase().includes(search.toLowerCase())
      );
      const matchesFilter = filter === "All" || item.funding?.toLowerCase().includes(filter.toLowerCase()) || item.level?.toLowerCase().includes(filter.toLowerCase());
      return matchesSearch && matchesFilter;
    });
  }, [search, data, filter]);

  return {
    search,
    setSearch,
    filter,
    setFilter,
    filtered,
  };
}
