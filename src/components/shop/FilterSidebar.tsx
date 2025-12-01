"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";

const CATEGORIES = ["All", "Jewelry", "Accessories", "Home Goods"];
const TYPES = ["Necklaces", "Rings", "Earrings", "Bracelets"];

export function FilterSidebar() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
    const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "All");
    const [selectedType, setSelectedType] = useState(searchParams.get("type") || "");
    const [inStockOnly, setInStockOnly] = useState(searchParams.get("inStock") === "true");

    // Update local state when URL changes
    useEffect(() => {
        setSelectedCategory(searchParams.get("category") || "All");
        setSelectedType(searchParams.get("type") || "");
        setInStockOnly(searchParams.get("inStock") === "true");
        const minPrice = searchParams.get("minPrice");
        const maxPrice = searchParams.get("maxPrice");
        if (minPrice && maxPrice) {
            setPriceRange([Number(minPrice), Number(maxPrice)]);
        }
    }, [searchParams]);

    const applyFilters = () => {
        const params = new URLSearchParams(searchParams.toString());

        if (selectedCategory && selectedCategory !== "All") params.set("category", selectedCategory);
        else params.delete("category");

        if (selectedType) params.set("type", selectedType);
        else params.delete("type");

        if (inStockOnly) params.set("inStock", "true");
        else params.delete("inStock");

        params.set("minPrice", priceRange[0].toString());
        params.set("maxPrice", priceRange[1].toString());

        router.push(`/shop?${params.toString()}`);
    };

    const clearFilters = () => {
        router.push("/shop");
        setPriceRange([0, 2000]);
        setSelectedCategory("All");
        setSelectedType("");
        setInStockOnly(false);
    };

    return (
        <div className="space-y-8 rounded-2xl border border-pink-100 bg-white p-6 shadow-sm">
            <div>
                <h3 className="mb-4 text-lg font-bold text-secondary font-heading">Categories</h3>
                <div className="space-y-2">
                    {CATEGORIES.map((cat) => (
                        <div key={cat} className="flex items-center">
                            <input
                                type="radio"
                                id={`cat-${cat}`}
                                name="category"
                                checked={selectedCategory === cat}
                                onChange={() => setSelectedCategory(cat)}
                                className="h-4 w-4 border-gray-300 text-primary focus:ring-primary"
                            />
                            <label htmlFor={`cat-${cat}`} className="ml-2 text-sm text-gray-600 cursor-pointer hover:text-primary">
                                {cat}
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="mb-4 text-lg font-bold text-secondary font-heading">Type</h3>
                <div className="space-y-2">
                    {TYPES.map((type) => (
                        <div key={type} className="flex items-center">
                            <input
                                type="radio"
                                id={`type-${type}`}
                                name="type"
                                checked={selectedType === type}
                                onChange={() => setSelectedType(type)}
                                className="h-4 w-4 border-gray-300 text-primary focus:ring-primary"
                            />
                            <label htmlFor={`type-${type}`} className="ml-2 text-sm text-gray-600 cursor-pointer hover:text-primary">
                                {type}
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="mb-4 text-lg font-bold text-secondary font-heading">Price Range</h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>${priceRange[0]}</span>
                        <span>${priceRange[1]}</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="2000"
                        step="50"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                        className="w-full accent-primary h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                </div>
            </div>

            <div>
                <div className="flex items-center">
                    <input
                        type="checkbox"
                        id="instock"
                        checked={inStockOnly}
                        onChange={(e) => setInStockOnly(e.target.checked)}
                        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <label htmlFor="instock" className="ml-2 text-sm text-gray-600 cursor-pointer hover:text-primary">
                        In Stock Only
                    </label>
                </div>
            </div>

            <div className="flex flex-col gap-2 pt-4 border-t border-gray-100">
                <Button onClick={applyFilters} className="w-full">Apply Filters</Button>
                <Button variant="ghost" onClick={clearFilters} className="w-full text-gray-500">Clear All</Button>
            </div>
        </div>
    );
}
