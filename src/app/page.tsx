"use client";

import { useState, useMemo } from "react";
import { BookCard } from "@/components/BookCard";
import { SearchAndFilters } from "@/components/SearchAndFilters";
import { books } from "@/data/books";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [maxPrice, setMaxPrice] = useState(150);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "Todos" || book.category === selectedCategory;
      const matchesPrice = book.price <= maxPrice;
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchQuery, selectedCategory, maxPrice]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-amber-900">
            Descubra seu próximo livro
          </h1>
          <p className="mt-2 text-gray-600">
            Explore nossa coleção de livros e encontre sua próxima leitura
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 flex-shrink-0">
            <SearchAndFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              maxPrice={maxPrice}
              onMaxPriceChange={setMaxPrice}
            />
          </aside>

          <main className="flex-1">
            <p className="text-sm text-gray-600 mb-4">
              {filteredBooks.length} livro(s) encontrado(s)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
            {filteredBooks.length === 0 && (
              <div className="text-center py-16 text-gray-500">
                Nenhum livro encontrado. Tente ajustar os filtros.
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
