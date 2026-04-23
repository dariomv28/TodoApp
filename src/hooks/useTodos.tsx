"use client";

import { useEffect, useMemo, useState } from "react";
import type { Todo, Priority } from "../types/todo";

const STORAGE_KEY = "todo_app_v1";

// Deterministic sample todos to avoid SSR/CSR mismatches
const sampleTodos: Todo[] = [
  {
    id: "t-sample-1",
    title: "Plan weekend trip",
    description: "Choose destination, book hotel, pack bags",
    completed: false,
    dueDate: null,
    priority: "high",
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "t-sample-2",
    title: "Grocery shopping",
    description: "Milk, eggs, bread, fruit",
    completed: false,
    dueDate: null,
    priority: "medium",
    createdAt: "2026-01-02T00:00:00.000Z",
  },
  {
    id: "t-sample-3",
    title: "Read a chapter",
    description: "Read from The Pragmatic Programmer",
    completed: true,
    dueDate: null,
    priority: "low",
    createdAt: "2026-01-03T00:00:00.000Z",
  },
];

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export type Filter = "all" | "active" | "completed";
export type Sort = "created" | "due" | "priority";

export default function useTodos() {
  // Start with deterministic sample data so server and client initial render match
  const [todos, setTodos] = useState<Todo[]>(sampleTodos);

  // Load persisted todos after mount (client-only) — declared before the save effect
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setTodos(JSON.parse(raw));
      }
    } catch {}
  }, []);

  // Persist todos whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {}
  }, [todos]);

  const counts = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const active = total - completed;
    return { total, completed, active };
  }, [todos]);

  function addTodo(payload: {
    title: string;
    description?: string;
    dueDate?: string | null;
    priority?: Priority;
  }) {
    const newTodo: Todo = {
      id: uid(),
      title: payload.title,
      description: payload.description || "",
      completed: false,
      dueDate: payload.dueDate || null,
      priority: payload.priority || "medium",
      createdAt: new Date().toISOString(),
    };
    setTodos((s) => [newTodo, ...s]);
    return newTodo;
  }

  function updateTodo(id: string, patch: Partial<Todo>) {
    setTodos((s) => s.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  }

  function deleteTodo(id: string) {
    setTodos((s) => s.filter((t) => t.id !== id));
  }

  function toggleTodo(id: string) {
    setTodos((s) => s.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  function clearCompleted() {
    setTodos((s) => s.filter((t) => !t.completed));
  }

  function getFiltered({ filter, search, sort }: { filter?: Filter; search?: string; sort?: Sort }) {
    let out = [...todos];
    if (search) {
      const q = search.toLowerCase();
      out = out.filter(
        (t) => t.title.toLowerCase().includes(q) || (t.description || "").toLowerCase().includes(q)
      );
    }
    if (filter === "active") out = out.filter((t) => !t.completed);
    else if (filter === "completed") out = out.filter((t) => t.completed);

    if (sort === "due") {
      out.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      });
    } else if (sort === "priority") {
      const rank: Record<Priority, number> = { high: 0, medium: 1, low: 2 };
      out.sort((a, b) => (rank[a.priority || "medium"] - rank[b.priority || "medium"]));
    } else {
      out.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }
    return out;
  }

  return {
    todos,
    counts,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    setTodos,
    getFiltered,
  };
}
