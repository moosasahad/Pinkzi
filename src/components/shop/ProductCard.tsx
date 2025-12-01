"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { ShoppingBag } from "lucide-react";

interface ProductCardProps {
    product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { addItemToCart } = useCart();

    return (
        <div className="group relative overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:shadow-md border border-gray-100 hover:border-primary/50">
            <Link href={`/products/${product.id}`} className="block">
                <div className="aspect-square relative overflow-hidden bg-gray-50">
                    <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {/* Add to cart button positioned absolutely, need to prevent link navigation when clicking it */}
                </div>
            </Link>
            <div className="absolute bottom-4 right-4 translate-y-full opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 z-10">
                <Button
                    size="sm"
                    onClick={(e) => {
                        e.preventDefault(); // Prevent navigation
                        addItemToCart(product);
                    }}
                    className="shadow-lg"
                    aria-label="Add to cart"
                >
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    Add
                </Button>
            </div>
            <div className="p-4">
                <Link href={`/products/${product.id}`}>
                    <h3 className="text-lg font-medium text-gray-900 font-heading hover:text-primary transition-colors">{product.name}</h3>
                </Link>
                <p className="mt-1 text-primary-dark font-semibold">${product.price.toFixed(2)}</p>
            </div>
        </div>
    );
};
