"use client";

import React, { useEffect, useState } from "react";
import type { Todo } from "../types/todo";

export default function TodoForm({
  onSave,
  onCancel,
  initial,
}: {
  onSave: (data: { title: string; description?: string; dueDate?: string | null; priority?: any }) => void;
  onCancel: () => void;
  initial?: Todo;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [dueDate, setDueDate] = useState(initial?.dueDate ?? "");
  const [priority, setPriority] = useState(initial?.priority ?? "medium");

  useEffect(() => {
    setTitle(initial?.title ?? "");
    setDescription(initial?.description ?? "");
    setDueDate(initial?.dueDate ?? "");
    setPriority(initial?.priority ?? "medium");
  }, [initial]);

  function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    if (!title.trim()) return;
    onSave({ title: title.trim(), description: description.trim(), dueDate: dueDate || null, priority });
    setTitle("");
    setDescription("");
    setDueDate("");
    setPriority("medium");
  }

  return (
    <form onSubmit={handleSubmit} role="form" aria-label="Add or edit task" className="space-y-4">
      <div className="border-b border-slate-100 pb-3 mb-2">
        <h3 className="text-lg font-semibold text-slate-800">{initial ? "Edit Task" : "Add New Task"}</h3>
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="todo-title-input">Title</label>
        <input
          id="todo-title-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="block w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 bg-slate-50 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"
          placeholder="What needs to be done?"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="todo-notes">Notes</label>
        <textarea
          id="todo-notes"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="block w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 bg-slate-50 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 resize-none"
          rows={3}
          placeholder="Optional details..."
        />
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="todo-due">Due</label>
          <input 
            id="todo-due"
            type="date" 
            value={dueDate ?? ""} 
            onChange={(e) => setDueDate(e.target.value)} 
            className="block w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 bg-slate-50 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500" 
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-semibold text-slate-700 mb-1.5" htmlFor="todo-priority">Priority</label>
          <select 
            id="todo-priority"
            value={priority} 
            onChange={(e) => setPriority(e.target.value as "low" | "medium" | "high")} 
            className="block w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 bg-slate-50 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-3 justify-end pt-4 border-t border-slate-100 mt-2">
          <button type="button" onClick={onCancel} aria-label="Cancel" className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg transition-colors hover:bg-slate-200 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-300">
            Cancel
          </button>
          <button type="submit" aria-label="Save task" className="px-5 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg shadow-sm transition-all hover:bg-indigo-700 hover:shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 active:scale-95">
            Save Task
          </button>
      </div>
    </form>
  );
}