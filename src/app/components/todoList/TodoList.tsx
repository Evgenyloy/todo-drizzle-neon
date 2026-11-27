import { getTodos } from "../../actions";
import Todo from "../todoItem/TodoItem";

import styles from "./todoList.module.css";

export async function TodoList() {
  const todos = await getTodos();

  return (
    <ul className={styles.list}>
      {todos.map((todo, index) => (
        <Todo todo={todo} index={index} key={todo.id} />
      ))}
    </ul>
  );
}
