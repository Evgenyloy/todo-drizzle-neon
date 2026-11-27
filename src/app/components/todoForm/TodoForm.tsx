import { addTodo } from "../../actions";
import styles from "./todoForm.module.css";

function TodoForm() {
  console.log(styles, "styles");
  return (
    <form action={addTodo} className={styles.form}>
      <input
        name="text"
        placeholder="Что нужно сделать?"
        className={styles.formInput}
        required
      />
      <button type="submit" className={styles.button}>
        Добавить
      </button>
    </form>
  );
}

export default TodoForm;
