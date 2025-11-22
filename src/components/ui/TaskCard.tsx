"use client";

import {
  CheckCircle,
  Circle,
  Edit2,
  Trash2,
  Tag,
  Calendar,
} from "lucide-react";
import { Task, Category } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface TaskCardProps {
  task: Task;
  category?: Category;
  darkMode: boolean;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function TaskCard({
  task,
  category,
  darkMode,
  onToggle,
  onEdit,
  onDelete,
}: TaskCardProps) {
  return (
    <Card
      className={`p-4 transition-all hover:shadow-md ${
        task.completed ? "opacity-60" : ""
      } ${darkMode ? "bg-gray-800 border-gray-700" : "bg-white"}`}
    >
      <div className="flex items-start gap-4">
        <button onClick={onToggle} className="mt-1 flex-shrink-0">
          {task.completed ? (
            <CheckCircle className="text-green-500" size={24} />
          ) : (
            <Circle
              className={darkMode ? "text-gray-600" : "text-gray-400"}
              size={24}
            />
          )}
        </button>

        <div className="flex-1">
          <h3
            className={`font-semibold mb-1 ${
              task.completed ? "line-through" : ""
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p
              className={`text-sm mb-2 ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              {task.description}
            </p>
          )}
          <div className="flex items-center gap-3 text-sm">
            {category && (
              <span
                className={`px-2 py-1 rounded-full text-white text-xs flex items-center gap-1 ${category.color}`}
              >
                <Tag size={14} />
                {category.name}
              </span>
            )}
            {task.dueDate && (
              <span
                className={`flex items-center gap-1 ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                <Calendar size={14} />
                {new Date(task.dueDate).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>

        <div className="flex gap-2 flex-shrink-0">
          <Button
            onClick={onEdit}
            variant="ghost"
            size="icon"
            className={darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}
          >
            <Edit2 size={18} />
          </Button>
          <Button
            onClick={onDelete}
            variant="ghost"
            size="icon"
            className="hover:bg-red-50 text-red-600 hover:text-red-700"
          >
            <Trash2 size={18} />
          </Button>
        </div>
      </div>
    </Card>
  );
}
