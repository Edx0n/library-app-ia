"use client";

import { categories } from "@/data/books";

interface SearchAndFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  maxPrice: number;
  onMaxPriceChange: (price: number) => void;
}

export function SearchAndFilters({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  maxPrice,
  onMaxPriceChange,
}: SearchAndFiltersProps) {
  return (
    <div className="space-y-4 p-4 bg-white rounded-xl shadow-md border border-amber-100">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Buscar livros
        </label>
        <input
          type="text"
          placeholder="Título ou autor..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full px-4 py-2 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Categoria
        </label>
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="w-full px-4 py-2 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Preço máximo: R$ {maxPrice}
        </label>
        <input
          type="range"
          min="0"
          max="150"
          step="5"
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(Number(e.target.value))}
          className="w-full accent-amber-500"
        />
      </div>
    </div>
  );
}
