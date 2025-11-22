import { useLocalStorage } from "./useLocalStorage";
import { Task } from "@/lib/types";
import { STORAGE_KEYS } from "@/lib/storage";

export function useTasks() {
  const [tasks, setTasks, isLoaded] = useLocalStorage<Task[]>(
    STORAGE_KEYS.TASKS,
    []
  );

  const addTask = (task: Omit<Task, "id" | "createdAt">) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setTasks([newTask, ...tasks]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return {
    tasks,
    isLoaded,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
  };
}
