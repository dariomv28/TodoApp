"use client";

import React from "react";

export default function Header({ count, onAddClick }: { count: number; onAddClick: () => void }) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
      <div>
        <h1 id="tasks-heading" className="text-3xl font-bold tracking-tight text-slate-900">Your Tasks</h1>
        <p className="text-slate-500 mt-1" aria-live="polite">
          You have <strong id="active-count" className="font-semibold text-slate-700">{count}</strong> active task(s)
        </p>
      </div>
      <div>
        <button
          type="button"
          onClick={onAddClick}
          aria-label="Create new task"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 active:scale-95"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          New Task
        </button>
      </div>
    </header>
  );
}