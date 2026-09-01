import { useEffect, useState } from "react";
import { getAllOpportunities, getOpportunities } from "../services/dataService";
import { subscribeToBrowserOpportunityUpdates } from "../services/browserStorage";

// Keeps catalogue pages in sync when a visitor adds an opportunity in this
// browser, including when it is submitted from another open tab.
export default function useOpportunityData(category) {
  const read = () => (category ? getOpportunities(category) : getAllOpportunities());
  const [opportunities, setOpportunities] = useState(read);

  useEffect(() => {
    const refresh = () => setOpportunities(read());
    refresh();
    return subscribeToBrowserOpportunityUpdates(refresh);
  }, [category]);

  return opportunities;
}
