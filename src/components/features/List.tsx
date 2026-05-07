import { CircleCheck, Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import { completeTodo, removeTodo, type Todo } from "@/redux/slices/todoSlice";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/redux/store";
import EditTodo from "./EditTodo";

interface ListProps {
  todo: Todo;
}

function List({ todo }: ListProps) {
  const dispatch = useDispatch<AppDispatch>();

  const handleDelete = (id: number) => {
    dispatch(removeTodo(id));
  };
  const handleComplete = (id: number) => {
    dispatch(completeTodo(id));
  };

  return (
    <>
      <li
        key={todo.id}
        className="p-3 rounded-2xl shadow-md border border-border bg-card hover:shadow-lg transition relative"
      >
        <p className="font-semibold text-2xl text-foreground">{todo.title}</p>
        <p className="text-sm text-muted-foreground mt-1">{todo.description}</p>
        <Button
          variant={"destructive"}
          onClick={() => handleDelete(todo.id)}
          className="cursor-pointer absolute top-1/2 -translate-y-1/2 right-3"
        >
          <Trash2 />
        </Button>

        {!todo.isCompleted && (
          <>
            <Button
              variant={"default"}
              onClick={() => handleComplete(todo.id)}
              className="cursor-pointer absolute top-1/2 -translate-y-1/2 right-15 bg-green-500"
            >
              <CircleCheck />
            </Button>

            <div className="absolute top-1/2 -translate-y-1/2 right-27">
              <EditTodo todo={todo} />
            </div>
          </>
        )}
      </li>
    </>
  );
}

export default List;
