"use client";

import { useState, useMemo } from "react";
import { Plus } from "lucide-react";
import { useTasks } from "@/app/hooks/useTasks";
import { useCategories } from "@/app/hooks/useCategories";
import { useLocalStorage } from "@/app/hooks/useLocalStorage";
import { Task, defaultCategories } from "@/lib/types";
import { STORAGE_KEYS } from "@/lib/storage";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { SearchBar } from "@/components/ui/SearchBar";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { EmptyState } from "@/components/ui/EmptyState";
import { TaskCard } from "@/components/ui/TaskCard";
import { CategoryTabs } from "@/components/ui/CategoryTabs";
import { TaskModal } from "@/components/ui/TaskModal";
import { CategoryModal } from "@/components/ui/CategoryModal";
import { Button } from "@/components/ui/button";

export default function Home() {
  const {
    tasks,
    isLoaded: tasksLoaded,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
  } = useTasks();
  const {
    categories,
    isLoaded: categoriesLoaded,
    addCategory,
    deleteCategory,
  } = useCategories();
  const [darkMode, setDarkMode] = useLocalStorage(
    STORAGE_KEYS.DARK_MODE,
    false
  );

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const isLoading = !tasksLoaded || !categoriesLoaded;

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesCategory =
        selectedCategory === "all" || task.category === selectedCategory;
      const matchesSearch = task.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [tasks, selectedCategory, searchQuery]);

  const taskCounts = useMemo(() => {
    return tasks.reduce((acc, task) => {
      acc[task.category] = (acc[task.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }, [tasks]);

  const completedCount = filteredTasks.filter((t) => t.completed).length;
  const totalCount = filteredTasks.length;

  const handleSaveTask = (
    taskData: Omit<Task, "id" | "createdAt" | "completed">
  ) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask(taskData);
    }
    setEditingTask(null);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowTaskModal(true);
  };

  const handleCloseTaskModal = () => {
    setShowTaskModal(false);
    setEditingTask(null);
  };

  const handleSaveCategory = (name: string, color: string) => {
    addCategory({ name, color });
  };

  const handleDeleteCategory = (id: string) => {
    const category = categories.find((c) => c.id === id);
    if (category) {
      tasks
        .filter((task) => task.category === category.name)
        .forEach((task) => deleteTask(task.id));
      deleteCategory(id);
    }
  };

  if (isLoading) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          darkMode ? "bg-gray-900" : "bg-gray-50"
        }`}
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto" />
          <p className={`mt-4 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
            Loading your tasks...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-8 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-4xl font-bold">My Tasks</h1>
            <ThemeToggle
              darkMode={darkMode}
              onToggle={() => setDarkMode(!darkMode)}
            />
          </div>

          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Categories */}
        <div className="mb-6">
          <CategoryTabs
            categories={categories}
            selectedCategory={selectedCategory}
            taskCounts={taskCounts}
            totalTasks={tasks.length}
            darkMode={darkMode}
            onSelectCategory={setSelectedCategory}
            onDeleteCategory={handleDeleteCategory}
            onAddCategory={() => setShowCategoryModal(true)}
            defaultCategoryIds={defaultCategories.map((c) => c.id)}
          />
        </div>

        {/* Progress Bar */}
        {totalCount > 0 && (
          <div className="mb-6">
            <ProgressBar
              completed={completedCount}
              total={totalCount}
              darkMode={darkMode}
            />
          </div>
        )}

        {/* Tasks List */}
        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <EmptyState
              darkMode={darkMode}
              onAddTask={() => setShowTaskModal(true)}
            />
          ) : (
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                category={categories.find((c) => c.name === task.category)}
                darkMode={darkMode}
                onToggle={() => toggleTask(task.id)}
                onEdit={() => handleEditTask(task)}
                onDelete={() => deleteTask(task.id)}
              />
            ))
          )}
        </div>
      </div>

      {/* Floating Add Button */}
      <Button
        onClick={() => setShowTaskModal(true)}
        className="fixed bottom-8 right-8 bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-all"
        size="icon"
      >
        <Plus size={28} />
      </Button>

      {/* Modals */}
      <TaskModal
        isOpen={showTaskModal}
        task={editingTask}
        categories={categories}
        darkMode={darkMode}
        onClose={handleCloseTaskModal}
        onSave={handleSaveTask}
      />

      <CategoryModal
        isOpen={showCategoryModal}
        darkMode={darkMode}
        onClose={() => setShowCategoryModal(false)}
        onSave={handleSaveCategory}
      />
    </div>
  );
}
