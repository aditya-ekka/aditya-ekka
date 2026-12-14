import { useEffect } from "react";
import { person } from "./content/profile";

export function usePageTitle(page?: string) {
  useEffect(() => {
    document.title = page ? `${page} · ${person.name}` : person.name;
  }, [page]);
}
