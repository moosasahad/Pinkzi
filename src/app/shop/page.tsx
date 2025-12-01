import React from "react";
import { ProductCard } from "@/components/shop/ProductCard";
import { Product } from "@/types";
import { FilterSidebar } from "@/components/shop/FilterSidebar";
import { SortDropdown } from "@/components/shop/SortDropdown";
import { Button } from "@/components/ui/Button";
import { Filter } from "lucide-react";

// Mock data with categories and types
const PRODUCTS: Product[] = [
    {
        id: 1,
        name: "Rose Gold Diamond Ring",
        price: 1299.00,
        imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
        category: "Jewelry",
        type: "Rings",
        inStock: true,
    },
    {
        id: 2,
        name: "Pink Sapphire Necklace",
        price: 899.00,
        imageUrl: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=800",
        category: "Jewelry",
        type: "Necklaces",
        inStock: true,
    },
    {
        id: 3,
        name: "Pearl Drop Earrings",
        price: 299.00,
        imageUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
        category: "Jewelry",
        type: "Earrings",
        inStock: false,
    },
    {
        id: 4,
        name: "Crystal Bracelet",
        price: 159.00,
        imageUrl: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800",
        category: "Jewelry",
        type: "Bracelets",
        inStock: true,
    },
    {
        id: 5,
        name: "Gold Chain Choker",
        price: 450.00,
        imageUrl: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=800",
        category: "Jewelry",
        type: "Necklaces",
        inStock: true,
    },
    {
        id: 6,
        name: "Diamond Studs",
        price: 699.00,
        imageUrl: "https://images.unsplash.com/photo-1589128777073-263566ae5e4d?auto=format&fit=crop&q=80&w=800",
        category: "Jewelry",
        type: "Earrings",
        inStock: true,
    },
    {
        id: 7,
        name: "Vintage Rose Ring",
        price: 350.00,
        imageUrl: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800",
        category: "Jewelry",
        type: "Rings",
        inStock: true,
    },
    {
        id: 8,
        name: "Layered Necklace Set",
        price: 180.00,
        imageUrl: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800",
        category: "Jewelry",
        type: "Necklaces",
        inStock: true,
    },
    {
        id: 9,
        name: "Silk Scarf",
        price: 45.00,
        imageUrl: "https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?auto=format&fit=crop&q=80&w=800",
        category: "Accessories",
        type: "Scarves",
        inStock: true,
    },
    {
        id: 10,
        name: "Velvet Jewelry Box",
        price: 85.00,
        imageUrl: "https://images.unsplash.com/photo-1512163143273-bde0e3cc540f?auto=format&fit=crop&q=80&w=800",
        category: "Home Goods",
        type: "Storage",
        inStock: true,
    }
];

async function getProducts(searchParams: { [key: string]: string | string[] | undefined }): Promise<Product[]> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    let filteredProducts = [...PRODUCTS];

    // Filter by Category
    const category = searchParams.category as string;
    if (category && category !== "All") {
        filteredProducts = filteredProducts.filter(p => p.category === category);
    }

    // Filter by Type
    const type = searchParams.type as string;
    if (type) {
        filteredProducts = filteredProducts.filter(p => p.type === type);
    }

    // Filter by Price
    const minPrice = Number(searchParams.minPrice) || 0;
    const maxPrice = Number(searchParams.maxPrice) || 10000;
    filteredProducts = filteredProducts.filter(p => p.price >= minPrice && p.price <= maxPrice);

    // Filter by Stock
    const inStock = searchParams.inStock === "true";
    if (inStock) {
        filteredProducts = filteredProducts.filter(p => p.inStock === true);
    }

    // Sorting
    const sort = searchParams.sort as string;
    if (sort === "price_asc") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sort === "price_desc") {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else {
        // Default newest (using ID as proxy for now)
        filteredProducts.sort((a, b) => b.id - a.id);
    }

    return filteredProducts;
}

export default async function ShopPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const resolvedSearchParams = await searchParams;
    const products = await getProducts(resolvedSearchParams);

    return (
        <main className="min-h-screen py-12 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h1 className="text-4xl font-bold text-secondary font-heading">Shop Collection</h1>
                        <p className="mt-2 text-gray-600">Explore our exclusive range of handcrafted jewelry.</p>
                    </div>
                    <SortDropdown />
                </div>

                <div className="flex flex-col gap-8 lg:flex-row">
                    {/* Sidebar - Hidden on mobile by default (could add a toggle) */}
                    <aside className="w-full lg:w-64 flex-shrink-0">
                        <div className="sticky top-24">
                            <FilterSidebar />
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <div className="flex-1">
                        {products.length > 0 ? (
                            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {products.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <div className="rounded-full bg-pink-100 p-6 mb-4">
                                    <Filter className="h-10 w-10 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">No products found</h3>
                                <p className="mt-2 text-gray-500">Try adjusting your filters to see more results.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
