"use client";

import { useState, useMemo } from "react";
import { cards } from "@/lib/data";

export default function Home() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<"date" | "status">("date");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(12);

  const categories = useMemo(() => {
    const cats = new Set(cards.map((c) => c.category));
    return Array.from(cats);
  }, []);

  const filtered = useMemo(() => {
    let result = cards.filter((c) => {
      const matchesSearch =
        c.headline.toLowerCase().includes(search.toLowerCase()) ||
        c.body.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = categoryFilter ? c.category === categoryFilter : true;
      return matchesSearch && matchesCategory;
    });

    if (sortKey === "date") {
      result = [...result].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else if (sortKey === "status") {
      const order = ["verified", "pending", "flagged", "disputed"];
      result = [...result].sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status));
    }

    return result;
  }, [search, categoryFilter, sortKey]);

  const visible = filtered.slice(0, visibleCount);

  return (
    <main className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Blockchain Receipt Tracker</h1>
          <p className="text-gray-600 mt-1">
            Real-time verification of receipts and transactions against bank statements. Built on a lightweight blockchain ledger.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-3 mb-6 items-center">
          <input
            type="text"
            placeholder="Search cards..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <select
            value={categoryFilter || ""}
            onChange={(e) => setCategoryFilter(e.target.value || null)}
            className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option value="">All categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <button
            onClick={() => setSortKey(sortKey === "date" ? "status" : "date")}
            className="border border-gray-300 rounded px-3 py-2 text-sm bg-white hover:bg-gray-100"
          >
            Sort by {sortKey === "date" ? "Status" : "Date"}
          </button>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {visible.map((card) => (
            <div
              key={card.id}
              className={`bg-white rounded-lg shadow border border-gray-200 p-4 transition-all duration-200 cursor-pointer hover:shadow-md ${
                expandedId === card.id ? "row-span-2" : ""
              }`}
              onClick={() => setExpandedId(expandedId === card.id ? null : card.id)}
            >
              <div className="flex items-start justify-between mb-2">
                <span
                  className={`text-xs font-semibold uppercase px-2 py-0.5 rounded ${
                    card.status === "verified"
                      ? "bg-green-100 text-green-800"
                      : card.status === "pending"
                      ? "bg-yellow-100 text-yellow-800"
                      : card.status === "flagged"
                      ? "bg-red-100 text-red-800"
                      : "bg-purple-100 text-purple-800"
                  }`}
                >
                  {card.status}
                </span>
                <span className="text-xs text-gray-400">{card.category}</span>
              </div>
              <h3 className="text-sm font-semibold text-gray-900 leading-tight mb-1">
                {card.headline}
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed mb-2">
                {expandedId === card.id ? card.body : card.body.slice(0, 80) + "..."}
              </p>
              {expandedId === card.id && (
                <div className="text-xs text-gray-500 mb-2 border-t pt-2 mt-2">
                  <p>
                    <strong>Amount:</strong> {card.amount}
                  </p>
                  <p>
                    <strong>Merchant:</strong> {card.merchant}
                  </p>
                  <p>
                    <strong>Account:</strong> {card.account}
                  </p>
                  {card.discrepancy && (
                    <p className="text-red-600 font-medium">
                      Discrepancy: {card.discrepancy}
                    </p>
                  )}
                </div>
              )}
              <div className="flex justify-between text-xs text-gray-400 mt-auto pt-2 border-t border-gray-100">
                <span>{card.date}</span>
                <span>{card.source}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        {visibleCount < filtered.length && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 text-sm"
            >
              Load more ({filtered.length - visibleCount} remaining)
            </button>
          </div>
        )}

        {filtered.length === 0 && (
          <p className="text-center text-gray-500 mt-8">No cards match your filters.</p>
        )}
      </div>
    </main>
  );
}
// recheck this
