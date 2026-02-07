"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";

export function Header() {
  const { cartCount } = useCart();
  const { favorites } = useFavorites();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-amber-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">📚</span>
            <span className="font-bold text-xl text-amber-800">Livraria Virtual</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link
              href="/"
              className="text-gray-600 hover:text-amber-600 font-medium transition-colors"
            >
              Início
            </Link>
            <Link
              href="/sobre"
              className="text-gray-600 hover:text-amber-600 font-medium transition-colors"
            >
              Sobre
            </Link>
            <Link
              href="/favoritos"
              className="flex items-center gap-1 text-gray-600 hover:text-amber-600 font-medium transition-colors"
            >
              <span>❤️</span>
              <span>Favoritos</span>
              {favorites.length > 0 && (
                <span className="bg-amber-100 text-amber-600 px-2 py-0.5 rounded-full text-xs font-bold">
                  {favorites.length}
                </span>
              )}
            </Link>
            <Link
              href="/cart"
              className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg transition-colors"
            >
              <span>🛒</span>
              <span>Carrinho</span>
              {cartCount > 0 && (
                <span className="bg-white text-amber-600 px-2 py-0.5 rounded-full text-sm font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
