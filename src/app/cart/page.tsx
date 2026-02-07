"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl">🛒</span>
          <h2 className="mt-4 text-2xl font-bold text-gray-800">
            Seu carrinho está vazio
          </h2>
          <p className="mt-2 text-gray-600">
            Adicione livros ao carrinho para continuar
          </p>
          <Link
            href="/"
            className="mt-6 inline-block px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg transition-colors"
          >
            Ver catálogo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-amber-900 mb-8">Carrinho de Compras</h1>

        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-xl shadow-md border border-amber-100"
            >
              <div className="relative w-full sm:w-24 h-32 sm:h-28 flex-shrink-0 bg-amber-100 rounded-lg overflow-hidden">
                <Image
                  src={item.coverUrl}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-lg text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.author}</p>
                <p className="text-amber-600 font-bold mt-1">
                  R$ {item.price.toFixed(2)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 rounded bg-gray-200 hover:bg-gray-300 font-bold"
                >
                  -
                </button>
                <span className="w-8 text-center font-medium">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 rounded bg-gray-200 hover:bg-gray-300 font-bold"
                >
                  +
                </button>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-amber-600">
                  R$ {(item.price * item.quantity).toFixed(2)}
                </span>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700 text-sm font-medium"
                >
                  Remover
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 bg-white rounded-xl shadow-md border border-amber-100">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-bold text-gray-800">Total:</span>
            <span className="text-2xl font-bold text-amber-600">
              R$ {cartTotal.toFixed(2)}
            </span>
          </div>
          <div className="flex gap-4">
            <button
              onClick={clearCart}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Limpar carrinho
            </button>
            <Link
              href="/"
              className="px-4 py-2 border border-amber-300 rounded-lg hover:bg-amber-50 transition-colors"
            >
              Continuar comprando
            </Link>
            <button className="flex-1 px-6 py-2 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg transition-colors">
              Finalizar compra
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
