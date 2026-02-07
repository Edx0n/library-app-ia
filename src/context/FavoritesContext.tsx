"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { Book } from "@/types/book";

interface FavoritesContextType {
  favorites: Book[];
  addFavorite: (book: Book) => void;
  removeFavorite: (bookId: string) => void;
  toggleFavorite: (book: Book) => void;
  isFavorite: (bookId: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<Book[]>([]);

  const addFavorite = useCallback((book: Book) => {
    setFavorites((prev) => {
      if (prev.some((f) => f.id === book.id)) return prev;
      return [...prev, book];
    });
  }, []);

  const removeFavorite = useCallback((bookId: string) => {
    setFavorites((prev) => prev.filter((f) => f.id !== bookId));
  }, []);

  const toggleFavorite = useCallback((book: Book) => {
    setFavorites((prev) => {
      const isFav = prev.some((f) => f.id === book.id);
      if (isFav) return prev.filter((f) => f.id !== book.id);
      return [...prev, book];
    });
  }, []);

  const isFavorite = useCallback(
    (bookId: string) => favorites.some((f) => f.id === bookId),
    [favorites]
  );

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
