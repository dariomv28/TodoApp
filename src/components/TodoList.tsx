"use client";

import React from "react";
import type { Todo } from "../types/todo";
import TodoItem from "./TodoItem";

export default function TodoList({
  todos,
  onToggle,
  onEdit,
  onDelete,
}: {
  todos: Todo[];
  onToggle: (id: string) => void;
  onEdit: (t: Todo) => void;
  onDelete: (id: string) => void;
}) {
  if (!todos.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-6 text-center bg-slate-50/50 m-4 rounded-xl border-2 border-dashed border-slate-200">
        <div className="bg-white p-3 rounded-full shadow-sm mb-3">
          <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
        </div>
        <h3 className="text-slate-800 font-semibold text-lg">No tasks found</h3>
        <p className="text-slate-500 text-sm mt-1">Get started by creating a new task.</p>
      </div>
    );
  }

  return (
    <ul role="list" className="m-0 p-0 list-none divide-y divide-slate-100">
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  );
}