export type Priority = "low" | "medium" | "high";

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: string | null; // YYYY-MM-DD
  priority?: Priority;
  createdAt: string; // ISO timestamp
}
