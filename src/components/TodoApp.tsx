"use client";

import React, { useMemo, useState } from "react";
import useTodos from "../hooks/useTodos";
import Header from "./Header";
import TodoForm from "./TodoForm";
import Filters from "./Filters";
import TodoList from "./TodoList";
import type { Todo } from "../types/todo";

export default function TodoApp() {
  const { todos, counts, addTodo, updateTodo, deleteTodo, toggleTodo, clearCompleted, getFiltered } = useTodos();
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [sort, setSort] = useState<"created" | "due" | "priority">("created");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Todo | null>(null);
  const [showForm, setShowForm] = useState(false);

  const visible = useMemo(() => getFiltered({ filter, search, sort }), [todos, filter, search, sort]);

  function handleSave(data: { title: string; description?: string; dueDate?: string | null; priority?: any }) {
    if (editing) {
      updateTodo(editing.id, data);
      setEditing(null);
    } else {
      addTodo(data);
    }
    setShowForm(false);
  }

  function handleEdit(todo: Todo) {
    setEditing(todo);
    setShowForm(true);
  }

  function handleCancel() {
    setShowForm(false);
    setEditing(null);
  }

  return (
    <div className="w-full max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
      <Header count={counts.active} onAddClick={() => setShowForm(true)} />
      
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Filters filter={filter} onFilterChange={setFilter} search={search} onSearchChange={setSearch} sort={sort} onSortChange={setSort} />
            <div className="hidden sm:flex items-center whitespace-nowrap">
              <button
                type="button"
                onClick={clearCompleted}
                disabled={counts.completed === 0}
                aria-disabled={counts.completed === 0}
                className={`text-sm font-medium transition-colors ${
                  counts.completed === 0 
                    ? "text-slate-300 cursor-not-allowed" 
                    : "text-slate-500 hover:text-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 rounded-md px-2 py-1"
                }`}
              >
                Clear completed
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <TodoList todos={visible} onToggle={toggleTodo} onEdit={handleEdit} onDelete={deleteTodo} />
          </div>
        </div>
        
        <aside className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sticky top-6">
            {showForm ? (
              <TodoForm onSave={handleSave} onCancel={handleCancel} initial={editing ?? undefined} />
            ) : (
              <div className="flex flex-col items-center justify-center text-center p-6 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
                <div className="bg-indigo-100 text-indigo-600 h-10 w-10 rounded-full flex items-center justify-center mb-3">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                <h3 className="text-base font-semibold text-slate-800">Quick Actions</h3>
                <p className="mt-2 text-sm text-slate-500">Click "New Task" above or select a task to edit it here.</p>
              </div>
            )}
            <div className="mt-8 pt-6 border-t border-slate-100">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Overview</h4>
              <div className="flex items-center justify-between text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100" aria-live="polite">
                <div className="flex flex-col items-center"><span className="font-bold text-slate-800 text-lg">{counts.total}</span> <span className="text-xs">Total</span></div>
                <div className="w-px h-8 bg-slate-200"></div>
                <div className="flex flex-col items-center"><span className="font-bold text-indigo-600 text-lg">{counts.active}</span> <span className="text-xs">Active</span></div>
                <div className="w-px h-8 bg-slate-200"></div>
                <div className="flex flex-col items-center"><span className="font-bold text-emerald-600 text-lg">{counts.completed}</span> <span className="text-xs">Done</span></div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}