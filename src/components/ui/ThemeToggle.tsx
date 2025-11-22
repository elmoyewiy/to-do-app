"use client";

import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ThemeToggleProps {
  darkMode: boolean;
  onToggle: () => void;
}

export function ThemeToggle({ darkMode, onToggle }: ThemeToggleProps) {
  return (
    <Button
      onClick={onToggle}
      variant="ghost"
      size="icon"
      className="rounded-lg bg-white/20 hover:bg-white/30 text-white"
    >
      {darkMode ? <Sun size={24} /> : <Moon size={24} />}
    </Button>
  );
}
