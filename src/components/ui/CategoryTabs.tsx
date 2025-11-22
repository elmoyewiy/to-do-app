"use client";

import { Trash2 } from "lucide-react";
import { Category } from "@/lib/types";
import { Button } from "@/components/ui/button";

interface CategoryTabsProps {
  categories: Category[];
  selectedCategory: string;
  taskCounts: Record<string, number>;
  totalTasks: number;
  darkMode: boolean;
  onSelectCategory: (category: string) => void;
  onDeleteCategory: (id: string) => void;
  onAddCategory: () => void;
  defaultCategoryIds: string[];
}

export function CategoryTabs({
  categories,
  selectedCategory,
  taskCounts,
  totalTasks,
  darkMode,
  onSelectCategory,
  onDeleteCategory,
  onAddCategory,
  defaultCategoryIds,
}: CategoryTabsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        onClick={() => onSelectCategory("all")}
        variant={selectedCategory === "all" ? "default" : "outline"}
        className={
          selectedCategory === "all"
            ? "bg-indigo-600 hover:bg-indigo-700"
            : darkMode
            ? "bg-gray-800 hover:bg-gray-700"
            : ""
        }
      >
        All ({totalTasks})
      </Button>

      {categories.map((category) => (
        <div key={category.id} className="relative group">
          <Button
            onClick={() => onSelectCategory(category.name)}
            variant={selectedCategory === category.name ? "default" : "outline"}
            className={`flex items-center gap-2 ${
              selectedCategory === category.name
                ? "bg-indigo-600 hover:bg-indigo-700"
                : darkMode
                ? "bg-gray-800 hover:bg-gray-700"
                : ""
            }`}
          >
            <span className={`w-3 h-3 rounded-full ${category.color}`} />
            {category.name} ({taskCounts[category.name] || 0})
          </Button>

          {!defaultCategoryIds.includes(category.id) && (
            <button
              onClick={() => onDeleteCategory(category.id)}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 size={12} />
            </button>
          )}
        </div>
      ))}

      <Button
        onClick={onAddCategory}
        variant="outline"
        className={`border-2 border-dashed ${
          darkMode
            ? "border-gray-700 hover:border-gray-600"
            : "border-gray-300 hover:border-gray-400"
        }`}
      >
        + New Category
      </Button>
    </div>
  );
}
