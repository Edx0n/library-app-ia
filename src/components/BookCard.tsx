"use client";

import Image from "next/image";
import { Book } from "@/types/book";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";

interface BookCardProps {
  book: Book;
}

export function BookCard({ book }: BookCardProps) {
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const fav = isFavorite(book.id);

  return (
    <div className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-amber-100">
      <div className="relative h-64 bg-gradient-to-br from-amber-50 to-orange-100 overflow-hidden">
        <button
          onClick={() => toggleFavorite(book)}
          className="absolute top-2 right-2 z-10 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center hover:bg-white transition-colors"
          aria-label={fav ? "Remover dos favoritos" : "Adicionar aos favoritos"}
        >
          <span className="text-xl">{fav ? "❤️" : "🤍"}</span>
        </button>
        <Image
          src={book.coverUrl}
          alt={book.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, 200px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="p-4">
        <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">
          {book.category}
        </span>
        <h3 className="mt-1 font-bold text-lg text-gray-900 line-clamp-2">
          {book.title}
        </h3>
        <p className="text-sm text-gray-600 mt-0.5">{book.author}</p>
        <p className="text-sm text-gray-500 mt-2 line-clamp-2">{book.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-amber-600">
            R$ {book.price.toFixed(2)}
          </span>
          <button
            onClick={() => addToCart(book)}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg transition-colors text-sm"
          >
            Comprar
          </button>
        </div>
      </div>
    </div>
  );
}
