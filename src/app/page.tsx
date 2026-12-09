import { Suspense } from "react";
import Link from "next/link";
import { TodoList } from "./components/TodoList";
import TodoForm from "./components/TodoForm";
import { getTodosPaginated, getTodosCount, getDoneCount } from "./actions";
import { Search } from "./components/Search";

import "./global.css";

async function DoneCounter({
  doneCountPromise,
}: {
  doneCountPromise: Promise<number>;
}) {
  const doneCount = await doneCountPromise;
  return <span className="text-sm text-gray-500">Выполнено: {doneCount}</span>;
}

function Pagination({
  currentPage,
  totalPages,
}: {
  currentPage: number;
  totalPages: number;
}) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center gap-2 mt-6">
      {currentPage > 1 ? (
        <Link
          href={`/?page=${currentPage - 1}`}
          className="px-3 py-1 border rounded hover:bg-gray-100"
        >
          ← Назад
        </Link>
      ) : (
        <span className="px-3 py-1 border rounded text-gray-300 cursor-not-allowed">
          ← Назад
        </span>
      )}

      <span className="px-3 py-1 text-sm text-gray-600">
        {currentPage} / {totalPages}
      </span>

      {currentPage < totalPages ? (
        <Link
          href={`/?page=${currentPage + 1}`}
          className="px-3 py-1 border rounded hover:bg-gray-100"
        >
          Вперед →
        </Link>
      ) : (
        <span className="px-3 py-1 border rounded text-gray-300 cursor-not-allowed">
          Вперед →
        </span>
      )}
    </div>
  );
}

async function PaginatedTodoList({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; query?: string }>;
}) {
  const params = await searchParams;
  const currentPage = Math.max(1, Number(params?.page) || 1);
  const query = params?.query ?? "";

  const [todos, totalCount] = await Promise.all([
    getTodosPaginated(currentPage, query),
    getTodosCount(query),
  ]);

  const totalPages = Math.ceil(totalCount / 5);

  if (todos.length === 0 && totalCount > 0) {
    return (
      <p className="text-gray-500">
        На этой странице задач нет.{" "}
        <Link href="/" className="text-blue-500 hover:underline">
          На первую
        </Link>
      </p>
    );
  }

  return (
    <>
      <TodoList todos={todos} />
      <Pagination currentPage={currentPage} totalPages={totalPages} />
    </>
  );
}

function ListSkeleton() {
  return (
    <ul className="space-y-2 animate-pulse">
      {[1, 2, 3, 4, 5].map((i) => (
        <li
          key={i}
          className="flex items-center gap-3 border p-3 rounded border-gray-200"
        >
          <div className="w-6 h-6 bg-gray-200 rounded" />
          <div className="flex-1 h-4 bg-gray-200 rounded" />
          <div className="w-5 h-5 bg-gray-200 rounded" />
        </li>
      ))}
    </ul>
  );
}

export default function Home({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const doneCountPromise = getDoneCount();

  return (
    <main className="p-8 max-w-xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-baseline gap-3">
          <h1 className="text-2xl font-bold">Мои задачи</h1>
          <Suspense fallback={<span className="text-sm text-gray-400">…</span>}>
            <DoneCounter doneCountPromise={doneCountPromise} />
          </Suspense>
        </div>
        <Link href="/done" className="text-blue-500 hover:underline">
          Выполненные →
        </Link>
      </div>

      <TodoForm />

      <Suspense fallback={<div className="h-10 mb-4" />}>
        <Search placeholder="Поиск задач..." />
      </Suspense>

      <Suspense fallback={<ListSkeleton />}>
        <PaginatedTodoList searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
