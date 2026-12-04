import { Suspense } from "react";
import { TodoList } from "./components/TodoList";
import TodoForm from "./components/TodoForm";
import Link from "next/link";
import { getTodos, getDoneCount } from "./actions";
import "../styles/style.css";


async function DoneCounter({
  doneCountPromise,
}: {
  doneCountPromise: Promise<number>;
}) {
  const doneCount = await doneCountPromise;
  return (
    <span className="text-sm text-gray-500">
      Выполнено: {doneCount}
    </span>
  );
}


async function TodoListSection({
  todosPromise,
}: {
  todosPromise: ReturnType<typeof getTodos>;
}) {
  const todos = await todosPromise;
  return <TodoList todos={todos} />;
}


function TodoListSkeleton() {
  return (
    <ul className="space-y-2 animate-pulse">
      {[1, 2, 3].map((i) => (
        <li key={i} className="flex items-center gap-3 border p-3 rounded">
          <div className="w-6 h-6 bg-gray-200 rounded" />
          <div className="flex-1 h-4 bg-gray-200 rounded" />
          <div className="w-5 h-5 bg-gray-200 rounded" />
        </li>
      ))}
    </ul>
  );
}


export default function Home() {
  const todosPromise = getTodos();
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

      <Suspense fallback={<TodoListSkeleton />}>
        <TodoListSection todosPromise={todosPromise} />
      </Suspense>
    </main>
  );
}