"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X, Search, User } from "lucide-react";
import { useCart } from "@/context/CartContext";

export const Header = () => {
    const { cartCount } = useCart();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-secondary font-heading">Pinkzy</span>
                </Link>

                <nav className="hidden md:flex items-center gap-8">
                    <Link href="/" className="text-sm font-medium text-gray-700 hover:text-primary-dark transition-colors">
                        Home
                    </Link>
                    <Link href="/shop" className="text-sm font-medium text-gray-700 hover:text-primary-dark transition-colors">
                        Shop
                    </Link>
                    <Link href="/contact" className="text-sm font-medium text-gray-700 hover:text-primary-dark transition-colors">
                        Contact
                    </Link>
                </nav>

                <div className="flex items-center gap-4">
                    <button className="p-2 rounded-full hover:bg-gray-100 transition-colors text-secondary">
                        <Search className="h-6 w-6" />
                    </button>

                    <Link href="/login" className="p-2 rounded-full hover:bg-gray-100 transition-colors text-secondary">
                        <User className="h-6 w-6" />
                    </Link>

                    <Link href="/cart" className="relative group">
                        <div className="p-2 rounded-full hover:bg-primary/20 transition-colors">
                            <ShoppingBag className="h-6 w-6 text-secondary" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-white ring-2 ring-white">
                                    {cartCount}
                                </span>
                            )}
                        </div>
                    </Link>

                    <button
                        className="md:hidden p-2 text-secondary"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden border-t border-gray-100 bg-white p-4">
                    <nav className="flex flex-col gap-4">
                        <Link
                            href="/"
                            className="text-base font-medium text-gray-700 hover:text-primary-dark"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Home
                        </Link>
                        <Link
                            href="/shop"
                            className="text-base font-medium text-gray-700 hover:text-primary-dark"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Shop
                        </Link>
                        <Link
                            href="/contact"
                            className="text-base font-medium text-gray-700 hover:text-primary-dark"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Contact
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
};
