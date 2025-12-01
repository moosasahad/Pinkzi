"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from "lucide-react";

export default function CartPage() {
    const { items, removeItemFromCart, updateQuantity, cartTotal, clearCart } = useCart();

    if (items.length === 0) {
        return (
            <main className="flex min-h-[60vh] flex-col items-center justify-center p-4 bg-white">
                <div className="mb-6 rounded-full bg-pink-50 p-8 animate-pulse">
                    <ShoppingBag className="h-12 w-12 text-primary" />
                </div>
                <h1 className="text-3xl font-bold text-secondary font-heading">Your Cart is Empty</h1>
                <p className="mt-4 text-gray-500 text-center max-w-md">
                    Looks like you haven't added anything yet.
                    Discover our latest collection and find something special.
                </p>
                <Link href="/shop" className="mt-8">
                    <Button size="lg" className="shadow-lg hover:shadow-xl">Start Shopping</Button>
                </Link>
            </main>
        );
    }

    return (
        <main className="min-h-screen py-12 bg-gray-50">
            <div className="container mx-auto px-4">
                <h1 className="mb-8 text-3xl font-bold text-secondary font-heading">Shopping Cart</h1>

                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Cart Items List */}
                    <div className="lg:col-span-2">
                        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
                            <div className="space-y-6">
                                {items.map((item) => (
                                    <div key={item.id} className="flex flex-col gap-4 sm:flex-row sm:items-center">
                                        <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                                            <Image
                                                src={item.imageUrl}
                                                alt={item.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>

                                        <div className="flex-1">
                                            <h3 className="text-lg font-medium text-gray-900">{item.name}</h3>
                                            <p className="text-primary-dark font-semibold">${item.price.toFixed(2)}</p>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center rounded-full border border-gray-200">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="p-2 text-gray-500 hover:text-secondary"
                                                >
                                                    <Minus className="h-4 w-4" />
                                                </button>
                                                <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="p-2 text-gray-500 hover:text-secondary"
                                                >
                                                    <Plus className="h-4 w-4" />
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => removeItemFromCart(item.id)}
                                                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                                aria-label="Remove item"
                                            >
                                                <Trash2 className="h-5 w-5" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 flex justify-between border-t border-gray-100 pt-6">
                                <Link href="/shop" className="flex items-center text-sm font-medium text-gray-600 hover:text-secondary">
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Continue Shopping
                                </Link>
                                <button
                                    onClick={clearCart}
                                    className="text-sm font-medium text-red-500 hover:text-red-600"
                                >
                                    Clear Cart
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 sticky top-24">
                            <h2 className="text-xl font-bold text-gray-900 font-heading">Order Summary</h2>

                            <div className="mt-6 space-y-4">
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Subtotal</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Shipping</span>
                                    <span>Free</span>
                                </div>
                                <div className="border-t border-gray-100 pt-4 flex justify-between text-lg font-bold text-gray-900">
                                    <span>Total</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                            </div>

                            <Link href="/checkout">
                                <Button className="mt-8 w-full" size="lg">
                                    Proceed to Checkout
                                </Button>
                            </Link>

                            <p className="mt-4 text-center text-xs text-gray-500">
                                Secure checkout powered by Pinkzy.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
