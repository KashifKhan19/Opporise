export default function FilterBar({
  country,
  setCountry,
  funding,
  setFunding,
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">

      <select
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        className="rounded-xl border p-3"
      >
        <option value="">All Countries</option>
        <option>Germany</option>
        <option>USA</option>
        <option>UK</option>
        <option>Canada</option>
      </select>

      <select
        value={funding}
        onChange={(e) => setFunding(e.target.value)}
        className="rounded-xl border p-3"
      >
        <option value="">All Funding</option>
        <option>Fully Funded</option>
        <option>Partially Funded</option>
        <option>Paid</option>
      </select>

    </div>
  );
}