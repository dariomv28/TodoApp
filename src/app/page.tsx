import TodoApp from "../components/TodoApp";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-start bg-slate-50 font-sans min-h-screen py-12">
      <a href="#todo-content" className="skip-link">Skip to content</a>
      <main id="todo-content" aria-label="Todo application" className="w-full max-w-5xl px-4 sm:px-6">
        <TodoApp />
      </main>
    </div>
  );
}