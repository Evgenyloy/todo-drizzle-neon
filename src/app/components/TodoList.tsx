import TodoItem from "./TodoItem";

type Todo = {
  id: number;
  text: string;
  done: boolean;
  createdAt: Date;
};

export function TodoList({ todos }: { todos: Todo[] }) {
  if (todos.length === 0) {
    return <p className="text-gray-500">Пока пусто</p>;
  }

  return (
    <ul className="space-y-2">
      {todos.map((todo, index) => (
        <TodoItem key={todo.id} todo={todo} index={index} />
      ))}
    </ul>
  );
}