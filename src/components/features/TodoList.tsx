import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { RootState } from "@/redux/store";
import { useSelector } from "react-redux";
import List from "./List";

function TodoList() {
  const todos = useSelector((state: RootState) => state.todos.todos);
  const completedTodos = todos.filter((todo) => todo.isCompleted === true);
  const pendingTodos = todos.filter((todo) => todo.isCompleted === false);

  console.log(todos);

  return (
    <div className="max-w-2xl mx-auto px-6 ">
      <Tabs defaultValue="pending" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="pending" className="cursor-pointer">
            Pending
          </TabsTrigger>
          <TabsTrigger value="completed" className="cursor-pointer">
            Completed
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="mt-6  text-white">
          <ul className="space-y-4">
            {pendingTodos.map((todo) => (
              <List todo={todo} key={todo.id} />
            ))}
          </ul>
        </TabsContent>

        <TabsContent value="completed" className="mt-6  text-white">
          <ul className="space-y-4">
            {completedTodos.map((todo) => (
              <List todo={todo} key={todo.id} />
            ))}
          </ul>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default TodoList;
