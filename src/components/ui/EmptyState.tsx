"use client";

import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  darkMode: boolean;
  onAddTask: () => void;
}

export function EmptyState({ darkMode, onAddTask }: EmptyStateProps) {
  return (
    <div
      className={`text-center py-20 rounded-lg shadow-sm ${
        darkMode ? "bg-gray-800" : "bg-white"
      }`}
    >
      <CheckCircle size={64} className="mx-auto text-gray-400 mb-4" />
      <h3 className="text-xl font-semibold mb-2">No tasks yet</h3>
      <p className={`mb-6 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
        Start by adding your first task!
      </p>
      <Button onClick={onAddTask} className="bg-indigo-600 hover:bg-indigo-700">
        Add Task
      </Button>
    </div>
  );
}
