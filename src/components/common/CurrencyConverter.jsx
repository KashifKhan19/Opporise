import { useState, useEffect } from "react";
import { DollarSign } from "lucide-react";

export default function CurrencyConverter() {
  const [amount, setAmount] = useState(1000);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetching a new rate on every keystroke/currency change — setting loading
    // true here (rather than deriving it) is intentional so the UI flips back
    // to "Calculating..." immediately instead of showing a stale amount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    fetch(`https://open.er-api.com/v6/latest/${fromCurrency}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.rates && data.rates[toCurrency]) {
          setConvertedAmount((amount * data.rates[toCurrency]).toFixed(2));
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [amount, fromCurrency, toCurrency]);

  return (
    <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white p-6 rounded-2xl shadow-sm border border-slate-800 my-8">
      <div className="flex items-center gap-2 text-blue-400 mb-2">
        <DollarSign size={20} />
        <h3 className="font-bold text-lg text-white">Live Stipend & Fee Calculator</h3>
      </div>
      <p className="text-slate-400 text-sm mb-6">Convert scholarship allowances or living expenses instantly.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
        {/* Input Amount */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">AMOUNT</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full bg-slate-800/80 border border-slate-700 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* From Currency */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">FROM</label>
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="w-full bg-slate-800/80 border border-slate-700 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="TWD">TWD (NT$)</option>
            <option value="JPY">JPY (¥)</option>
          </select>
        </div>

        {/* To Currency */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">TO</label>
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="w-full bg-slate-800/80 border border-slate-700 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="EUR">EUR (€)</option>
            <option value="USD">USD ($)</option>
            <option value="GBP">GBP (£)</option>
            <option value="PKR">PKR (Rs)</option>
            <option value="INR">INR (₹)</option>
            <option value="CAD">CAD ($)</option>
          </select>
        </div>
      </div>

      {/* Result Banner */}
      <div className="mt-6 p-4 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-between">
        <span className="text-sm text-slate-300">Estimated Value:</span>
        <span className="text-xl font-extrabold text-blue-400">
          {loading ? "Calculating..." : `${convertedAmount} ${toCurrency}`}
        </span>
      </div>
    </div>
  );
}