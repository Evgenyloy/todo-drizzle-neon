import { Suspense } from "react";
import { TodoList } from "./components/todoList/TodoList";
import TodoForm from "./components/todoForm/TodoForm";
import styles from "./page.module.css";
import "./global.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <h1 className="text-2xl font-bold mb-4">Мои задачи</h1>
      <TodoForm />
      <Suspense fallback={<p className={styles.fallback}>Загружаем задачи…</p>}>
        <TodoList />
      </Suspense>
    </main>
  );
}
