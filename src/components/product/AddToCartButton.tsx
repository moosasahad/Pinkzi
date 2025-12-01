"use client";

import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types";
import { ShoppingBag } from "lucide-react";
import { useState } from "react";

export function AddToCartButton({ product }: { product: Product }) {
    const { addItemToCart } = useCart();
    const [isAdded, setIsAdded] = useState(false);

    const handleAddToCart = () => {
        addItemToCart(product);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <Button
            size="lg"
            onClick={handleAddToCart}
            className="flex-1 md:flex-none shadow-xl hover:shadow-2xl transition-all transform active:scale-95"
        >
            <ShoppingBag className="mr-2 h-5 w-5" />
            {isAdded ? "Added to Cart!" : "Add to Cart"}
        </Button>
    );
}
