"use client";

import React from "react";
import type { Todo } from "../types/todo";

function PriorityBadge({ priority }: { priority?: string }) {
  if (priority === "high") return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-50 text-rose-600 border border-rose-200/60">High</span>;
  if (priority === "medium") return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-600 border border-amber-200/60">Medium</span>;
  return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-600 border border-emerald-200/60">Low</span>;
}

export default function TodoItem({
  todo,
  onToggle,
  onEdit,
  onDelete,
}: {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (t: Todo) => void;
  onDelete: (id: string) => void;
}) {
  const titleId = `todo-title-${todo.id}`;
  const checkboxId = `todo-checkbox-${todo.id}`;

  return (
    <li className="group border-b border-slate-100 last:border-b-0 hover:bg-slate-50/80 transition-colors duration-200">
      <div className="flex items-start gap-4 p-5">
        <div className="flex-shrink-0 pt-0.5">
          <input
            id={checkboxId}
            aria-labelledby={titleId}
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            className="w-5 h-5 rounded border-slate-300 text-indigo-600 shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
            aria-label={`Mark ${todo.title} as ${todo.completed ? "incomplete" : "complete"}`}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <label 
                id={titleId} 
                htmlFor={checkboxId} 
                className={`block text-base font-semibold cursor-pointer transition-colors ${todo.completed ? "line-through text-slate-400" : "text-slate-800"}`}
              >
                {todo.title}
              </label>
              {todo.description ? <p className="text-sm text-slate-500 mt-1.5 leading-snug truncate">{todo.description}</p> : null}
            </div>
            <div className="flex items-center gap-3 sm:flex-shrink-0 mt-2 sm:mt-0">
              {todo.dueDate ? (
                <div className="flex items-center text-xs text-slate-500 font-medium">
                  <svg className="w-3.5 h-3.5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {todo.dueDate}
                </div>
              ) : null}
              <PriorityBadge priority={todo.priority} />
            </div>
          </div>
          <div className="mt-3.5 flex items-center gap-4 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
            <button 
              type="button" 
              onClick={() => onEdit(todo)} 
              aria-label={`Edit ${todo.title}`} 
              className="text-xs font-semibold text-slate-400 hover:text-indigo-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded px-1 -ml-1"
            >
              Edit
            </button>
            <button 
              type="button" 
              onClick={() => onDelete(todo.id)} 
              aria-label={`Delete ${todo.title}`} 
              className="text-xs font-semibold text-slate-400 hover:text-rose-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded px-1"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}