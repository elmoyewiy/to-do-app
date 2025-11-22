"use client";

import { useState, useEffect } from "react";
import { colorOptions } from "@/lib/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface CategoryModalProps {
  isOpen: boolean;
  darkMode: boolean;
  onClose: () => void;
  onSave: (name: string, color: string) => void;
}

export function CategoryModal({
  isOpen,
  darkMode,
  onClose,
  onSave,
}: CategoryModalProps) {
  const [name, setName] = useState("");
  const [color, setColor] = useState("bg-blue-500");

  useEffect(() => {
    if (!isOpen) {
      setName("");
      setColor("bg-blue-500");
    }
  }, [isOpen]);

  const handleSave = () => {
    if (!name.trim()) return;
    onSave(name, color);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={darkMode ? "bg-gray-800 text-white" : ""}>
        <DialogHeader>
          <DialogTitle>Add New Category</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Category Name *
            </label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter category name"
              className={darkMode ? "bg-gray-700 border-gray-600" : ""}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Color</label>
            <div className="grid grid-cols-4 gap-2">
              {colorOptions.map((colorOption) => (
                <button
                  key={colorOption}
                  onClick={() => setColor(colorOption)}
                  className={`h-12 rounded-lg ${colorOption} transition-all ${
                    color === colorOption
                      ? "ring-4 ring-indigo-500 scale-105"
                      : "hover:scale-105"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <Button
            onClick={handleSave}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700"
          >
            Add Category
          </Button>
          <Button onClick={onClose} variant="outline" className="flex-1">
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
