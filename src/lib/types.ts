export interface Task {
  id: string;
  title: string;
  description?: string;
  category: string;
  completed: boolean;
  dueDate?: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export const defaultCategories: Category[] = [
  { id: "1", name: "Work", color: "bg-blue-500" },
  { id: "2", name: "Personal", color: "bg-green-500" },
  { id: "3", name: "School", color: "bg-purple-500" },
  { id: "4", name: "Errands", color: "bg-yellow-500" },
];

export const colorOptions = [
  "bg-blue-500",
  "bg-green-500",
  "bg-purple-500",
  "bg-yellow-500",
  "bg-red-500",
  "bg-pink-500",
  "bg-indigo-500",
  "bg-orange-500",
];
