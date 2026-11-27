import { toggleTodo, deleteTodo } from "../../actions";
import { Cross } from "../../components/Icons";
import { Tick } from "../../components/Icons";
import styles from "./todoItem.module.css";

type Todo = {
  id: number;
  text: string;
  done: boolean;
  createdAt: Date;
};

async function TodoItem({ todo, index }: { todo: Todo; index: number }) {
  return (
    <li key={todo.id} className={styles.item}>
      <span className={`${todo.done ? styles.done : ""}`}>
        {index + 1}. {todo.text}
      </span>
      <div className={styles.iconsContainer}>
        <form
          action={async () => {
            "use server";
            await toggleTodo(todo.id);
          }}
        >
          <button type="submit" className={styles.button}>
            {
              <Tick
                className={`${styles.tick} ${todo.done ? "" : styles.tickDone}`}
              />
            }
          </button>
        </form>
        <form
          action={async () => {
            "use server";
            await deleteTodo(todo.id);
          }}
        >
          <button type="submit" className={styles.buttonCross}>
            {<Cross className={styles.cross} />}
          </button>
        </form>
      </div>
    </li>
  );
}

export default TodoItem;
