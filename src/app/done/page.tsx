import { Suspense } from "react";
import Link from "next/link";
import { getDoneTodos } from "../actions";
import { TodoList } from "../components/TodoList";

async function DoneList() {
  const todos = await getDoneTodos();

  if (todos.length === 0) {
    return <p className="text-gray-500">Пока нет выполненных задач</p>;
  }

  return <TodoList todos={todos} />;
}

function DoneListSkeleton() {
  return (
    <ul className="space-y-2 animate-pulse">
      {[1, 2, 3].map((i) => (
        <li key={i} className="flex items-center gap-3 border p-3 rounded">
          <div className="w-6 h-6 bg-gray-200 rounded" />
          <div className="flex-1 h-4 bg-gray-200 rounded" />
        </li>
      ))}
    </ul>
  );
}

export default function DonePage() {
  return (
    <main className="p-8 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Выполненные</h1>
        <Link href="/" className="text-blue-500 hover:underline">
          ← Все задачи
        </Link>
      </div>

      <Suspense fallback={<DoneListSkeleton />}>
        <DoneList />
      </Suspense>
    </main>
  );
}