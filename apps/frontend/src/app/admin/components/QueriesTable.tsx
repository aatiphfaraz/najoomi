"use client";
import React, { useCallback, useEffect, useState } from "react";

type ChatQuery = {
  id: string;
  phone: string;
  query: string;
  pageUrl: string;
  createdAt: string;
};

const formatWhen = (iso: string) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
};

/** wa.me needs digits only, with a country code; a bare ten-digit number is treated as Indian. */
const whatsappLink = (phone: string) => {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10) return null;
  return `https://wa.me/${digits.length === 10 ? `91${digits}` : digits}`;
};

const pagePath = (url: string) => {
  try {
    return new URL(url).pathname || "/";
  } catch {
    return url || "";
  }
};

/** Questions sent through the chat popover, newest first. */
const QueriesTable: React.FC = () => {
  const [queries, setQueries] = useState<ChatQuery[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    fetch("/api/queries")
      .then((res) => {
        if (!res.ok) throw new Error(res.status === 401 ? "Your session has expired. Log in again." : "Failed to fetch queries");
        return res.json();
      })
      .then((data) => {
        setQueries(data.queries || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  useEffect(load, [load]);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm text-mute">
          {loading ? "Loading…" : `${queries.length} ${queries.length === 1 ? "query" : "queries"}, newest first`}
          {!loading && queries.length === 500 ? " (showing the latest 500)" : ""}
        </p>
        <button type="button" onClick={load} className="link-underline cursor-pointer bg-transparent text-sm">
          Refresh
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border border-line-strong bg-paper text-sm text-ink">
          <thead>
            <tr className="bg-sand text-left text-primary">
              <th className="whitespace-nowrap border border-line px-4 py-2">Received</th>
              <th className="border border-line px-4 py-2">Phone</th>
              <th className="border border-line px-4 py-2">Question</th>
              <th className="border border-line px-4 py-2">Sent from</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="animate-pulse py-8 text-center text-mute">Loading queries...</td></tr>
            ) : error ? (
              <tr><td colSpan={4} className="py-8 text-center text-red-700">{error}</td></tr>
            ) : queries.length === 0 ? (
              <tr><td colSpan={4} className="py-8 text-center text-mute">No queries yet.</td></tr>
            ) : (
              queries.map((q) => {
                const wa = whatsappLink(q.phone);
                return (
                  <tr key={q.id} className="align-top hover:bg-sand/60">
                    <td className="whitespace-nowrap border border-line px-4 py-2 text-mute">{formatWhen(q.createdAt)}</td>
                    <td className="whitespace-nowrap border border-line px-4 py-2">
                      {q.phone}
                      {wa && (
                        <a href={wa} target="_blank" rel="noopener noreferrer" className="ml-2 font-semibold text-primary underline decoration-gold underline-offset-2">
                          WhatsApp
                        </a>
                      )}
                    </td>
                    <td className="min-w-[260px] whitespace-pre-wrap break-words border border-line px-4 py-2">{q.query}</td>
                    <td className="border border-line px-4 py-2 text-mute">{pagePath(q.pageUrl)}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default QueriesTable;
