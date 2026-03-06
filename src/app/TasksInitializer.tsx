"use client";

import { useEffect } from "react";
import { useTasks, type Task } from "../store/userTasks";
import AddTask from "../components/ui/component/AddTask";
import TodoList from "../components/ui/component/TodoList";

export default function TasksInitializer({ tasks }: { tasks: Task[] }) {
  const setInitial = useTasks(s => s.setInitial);

  useEffect(() => {
    setInitial(tasks);          
  }, [tasks, setInitial]);

  return (
    <main className="w-full px-4 md:px-8">
      <div className="text-center my-5 flex flex-col gap-4">
        <h1 className="text-2xl font-bold">Todo list App</h1>
        <AddTask />
      </div>
      <TodoList tasks={tasks}/>
    </main>
  );
}
