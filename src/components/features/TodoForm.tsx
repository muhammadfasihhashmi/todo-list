import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/redux/store";
import { addTodo } from "@/redux/slices/todoSlice";

function TodoForm() {
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");

  const dispatch = useDispatch<AppDispatch>();

  const handleTitle = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
  };
  const handleDescription = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDescription(event.target.value);
  };
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const todo = {
      id: Date.now(),
      title,
      description,
      isCompleted: false,
    };
    dispatch(addTodo(todo));
    setTitle("");
    setDescription("");
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-[1400px] mx-auto p-16 text-white flex flex-col gap-3"
    >
      <label>Enter Todo :</label>
      <Input type="text" value={title} onChange={handleTitle} />
      <label>Enter Todo Desc :</label>
      <Input type="text" value={description} onChange={handleDescription} />
      <Button
        variant={"default"}
        type="submit"
        className="self-center bg-orange-500 cursor-pointer mt-3"
      >
        Add Todo
      </Button>
    </form>
  );
}

export default TodoForm;
