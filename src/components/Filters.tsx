"use client";

import React from "react";

export default function Filters({
  filter,
  onFilterChange,
  search,
  onSearchChange,
  sort,
  onSortChange,
}: {
  filter: "all" | "active" | "completed";
  onFilterChange: (v: "all" | "active" | "completed") => void;
  search: string;
  onSearchChange: (s: string) => void;
  sort: "created" | "due" | "priority";
  onSortChange: (s: "created" | "due" | "priority") => void;
}) {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
      <div role="group" aria-label="Filter tasks" className="flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200/60 w-full sm:w-auto shadow-sm">
        {(["all", "active", "completed"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => onFilterChange(f)}
            aria-pressed={filter === f}
            className={`flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              filter === f
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="flex-1 w-full relative">
        <label className="sr-only" htmlFor="search-input">Search tasks</label>
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          id="search-input"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks..."
          aria-label="Search tasks"
          className="w-full pl-9 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"
        />
      </div>

      <div className="w-full sm:w-auto">
        <label className="sr-only" htmlFor="sort-select">Sort tasks</label>
        <select
          id="sort-select"
          value={sort}
          onChange={(e) => onSortChange(e.target.value as any)}
          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"
          aria-label="Sort tasks"
        >
          <option value="created">Newest</option>
          <option value="due">Due date</option>
          <option value="priority">Priority</option>
        </select>
      </div>
    </div>
  );
}