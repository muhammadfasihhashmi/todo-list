import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { Pencil } from "lucide-react";
import { useState } from "react";
import { Input } from "../ui/input";
import { updateTodo, type Todo } from "@/redux/slices/todoSlice";
import type { AppDispatch } from "@/redux/store";
import { useDispatch } from "react-redux";

interface props {
  todo: Todo;
}

function EditTodo({ todo }: props) {
  const dispatch = useDispatch<AppDispatch>();
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description);
  const [showDialog, setShowDialog] = useState(false);

  const handleTitle = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
  };
  const handleDescription = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDescription(event.target.value);
  };

  const hanldeSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const updatedTodo = {
      ...todo,
      title,
      description,
    };
    dispatch(updateTodo(updatedTodo));
    setShowDialog(false);
  };

  return (
    <div className="border-2 border-white">
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogTrigger>
          <Button className="cursor-pointer">
            <Pencil />
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-center">Edit Todo</DialogTitle>
            <DialogDescription>
              <form
                onSubmit={hanldeSave}
                className="max-w-[1400px] mx-auto p-16 text-black flex flex-col gap-3"
              >
                <label>Title :</label>
                <Input
                  type="text"
                  value={title}
                  onChange={handleTitle}
                  className="border-black"
                />
                <label>Description :</label>
                <Input
                  type="text"
                  value={description}
                  onChange={handleDescription}
                  className="border-black"
                />
                <Button
                  variant={"default"}
                  type="submit"
                  className="self-center bg-orange-500 cursor-pointer mt-3"
                >
                  Save Todo
                </Button>
              </form>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default EditTodo;
