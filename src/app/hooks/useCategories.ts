import { useLocalStorage } from "./useLocalStorage";
import { Category, defaultCategories } from "@/lib/types";
import { STORAGE_KEYS } from "@/lib/storage";

export function useCategories() {
  const [categories, setCategories, isLoaded] = useLocalStorage<Category[]>(
    STORAGE_KEYS.CATEGORIES,
    defaultCategories
  );

  const addCategory = (category: Omit<Category, "id">) => {
    const newCategory: Category = {
      ...category,
      id: Date.now().toString(),
    };
    setCategories([...categories, newCategory]);
  };

  const deleteCategory = (id: string) => {
    setCategories(categories.filter((cat) => cat.id !== id));
  };

  return {
    categories,
    isLoaded,
    addCategory,
    deleteCategory,
  };
}
