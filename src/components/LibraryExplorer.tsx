"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Collection, Report } from "@/lib/types";
import { ReportCover } from "@/components/ReportCover";

interface LibraryExplorerProps {
  reports: Report[];
  collections: Collection[];
}

export function LibraryExplorer({ reports, collections }: LibraryExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedCollection, setSelectedCollection] = useState("all");
  const [selectedTopic, setSelectedTopic] = useState("all");
  const [availabilityFilter, setAvailabilityFilter] = useState("all");
  const [sortBy, setSortBy] = useState<"date" | "title" | "collection">("date");

  const allTopics = useMemo(() => {
    const set = new Set<string>();
    for (const r of reports) {
      for (const t of r.topics) set.add(t);
    }
    return Array.from(set).sort();
  }, [reports]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = reports.filter((r) => {
      if (selectedCollection !== "all" && r.collectionSlug !== selectedCollection) return false;
      if (selectedTopic !== "all" && !r.topics.includes(selectedTopic)) return false;
      if (availabilityFilter === "sample" && !r.hasFreeSample) return false;
      if (availabilityFilter === "executive" && !r.isExecutiveOnly) return false;
      if (availabilityFilter === "standard" && r.isExecutiveOnly) return false;
      if (!q) return true;
      const haystack = [
        r.title,
        r.subtitle,
        r.editorialPresentation,
        ...r.topics,
        ...r.questionsAnswered,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    return [...list].sort((a, b) => {
      if (sortBy === "title") return a.title.localeCompare(b.title);
      if (sortBy === "collection") return a.collectionSlug.localeCompare(b.collectionSlug);
      const da = a.publishedAt || "0000-00-00";
      const db = b.publishedAt || "0000-00-00";
      return db.localeCompare(da);
    });
  }, [reports, query, selectedCollection, selectedTopic, availabilityFilter, sortBy]);

  return (
    <div>
      <search className="bg-[#F6F4EE] border border-[#DCD6CA] p-5 sm:p-6 mb-10">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
        >
          <div className="md:col-span-3">
            <label htmlFor="lib-q" className="block text-xs font-bold uppercase tracking-wider text-[#14253A] mb-1.5">
              Keyword search
            </label>
            <input
              id="lib-q"
              name="q"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. agentic, hierarchy, operating model"
              className="rri-input"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="lib-col" className="block text-xs font-bold uppercase tracking-wider text-[#14253A] mb-1.5">
              Collection
            </label>
            <select
              id="lib-col"
              name="collection"
              value={selectedCollection}
              onChange={(e) => setSelectedCollection(e.target.value)}
              className="rri-input"
            >
              <option value="all">All 6 collections</option>
              {collections.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.code} — {c.title}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="lib-topic" className="block text-xs font-bold uppercase tracking-wider text-[#14253A] mb-1.5">
              Topic
            </label>
            <select
              id="lib-topic"
              name="topic"
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="rri-input"
            >
              <option value="all">All topics</option>
              {allTopics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="lib-type" className="block text-xs font-bold uppercase tracking-wider text-[#14253A] mb-1.5">
              Publication Type
            </label>
            <select
              id="lib-type"
              name="type"
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              className="rri-input"
            >
              <option value="all">All editions</option>
              <option value="sample">Free sample available</option>
              <option value="standard">Standard reports</option>
              <option value="executive">Executive dossiers</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="lib-sort" className="block text-xs font-bold uppercase tracking-wider text-[#14253A] mb-1.5">
              Sort
            </label>
            <select
              id="lib-sort"
              name="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "date" | "title" | "collection")}
              className="rri-input"
            >
              <option value="date">Recent</option>
              <option value="title">Title</option>
              <option value="collection">Collection</option>
            </select>
          </div>
        </form>
      </search>

      <div className="flex items-center justify-between mb-6 text-xs text-[#657B8D]" role="status" aria-live="polite">
        <span>
          Showing <strong className="text-[#14253A]">{filtered.length}</strong> of {reports.length}{" "}
          catalog entries
        </span>
        {(query || selectedCollection !== "all" || selectedTopic !== "all" || availabilityFilter !== "all") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCollection("all");
              setSelectedTopic("all");
              setAvailabilityFilter("all");
            }}
            className="text-[#9E1B1B] font-semibold underline cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="border border-[#DCD6CA] p-10 text-center bg-[#F6F4EE]">
          <p className="font-serif-rri text-xl font-bold text-[#14253A]">
            No matching research entries found.
          </p>
          <p className="text-sm text-[#30343B] mt-2">
            Try clearing one of your active filters or searching a broader organizational term.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((report) => {
            const col = collections.find((c) => c.slug === report.collectionSlug) ?? null;
            return (
              <article
                key={report.id}
                className="flex flex-col justify-between border border-[#DCD6CA] bg-white p-5"
              >
                <div>
                  <Link href={`/reports/${report.slug}`} className="block no-underline mb-4">
                    <ReportCover report={report} collection={col} />
                  </Link>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#657B8D]">
                    {col ? `${col.code} · ${col.title}` : report.collectionSlug}
                  </p>
                  <h2 className="font-serif-rri text-xl font-bold text-[#14253A] mt-1 leading-snug">
                    <Link href={`/reports/${report.slug}`} className="no-underline hover:underline text-[#14253A]">
                      {report.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-[#30343B] mt-2 leading-relaxed">{report.subtitle}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#EAE5DA] flex items-center justify-between gap-3">
                  <div className="text-xs">
                    <span className="font-bold text-[#14253A] text-sm">€{report.priceEur}</span>
                    <span className="text-[#657B8D] ml-1.5">
                      {report.hasFreeSample ? "· Free sample" : "· In preparation"}
                    </span>
                  </div>
                  <Link href={`/reports/${report.slug}`} className="rri-btn-outline text-xs py-2 px-3 min-h-[38px]">
                    View dossier
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
