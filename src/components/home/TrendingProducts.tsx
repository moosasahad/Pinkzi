import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { Button } from "@/components/ui/Button";

// Mock data - in a real app this would come from props or API
const TRENDING_PRODUCTS: Product[] = [
    {
        id: 1,
        name: "Rose Gold Diamond Ring",
        price: 1299.00,
        imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 2,
        name: "Pink Sapphire Necklace",
        price: 899.00,
        imageUrl: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 3,
        name: "Pearl Drop Earrings",
        price: 299.00,
        imageUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 4,
        name: "Crystal Bracelet",
        price: 159.00,
        imageUrl: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 5,
        name: "Gold Layered Chain",
        price: 450.00,
        imageUrl: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=800",
    }
];

export function TrendingProducts() {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-secondary font-heading">Trending Now</h2>
                        <p className="mt-2 text-gray-500">Curated picks that everyone is loving.</p>
                    </div>
                    <Link href="/shop">
                        <Button variant="ghost" className="hidden sm:inline-flex">View All</Button>
                    </Link>
                </div>

                <div className="relative">
                    <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide">
                        {TRENDING_PRODUCTS.map((product) => (
                            <div key={product.id} className="min-w-[280px] md:min-w-[320px] snap-start group relative">
                                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100">
                                    <div className="absolute top-4 left-4 z-10">
                                        <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/90 text-xs font-bold text-secondary shadow-sm backdrop-blur-sm">
                                            Hot
                                        </span>
                                    </div>
                                    <Image
                                        src={product.imageUrl}
                                        alt={product.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    {/* Overlay on hover */}
                                    <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />

                                    {/* Quick add button could go here */}
                                    <div className="absolute bottom-4 left-0 right-0 px-4 opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                                        <Button className="w-full shadow-lg bg-white text-secondary hover:bg-primary hover:text-white">
                                            View Details
                                        </Button>
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <h3 className="text-lg font-medium text-gray-900 group-hover:text-secondary transition-colors">
                                        {product.name}
                                    </h3>
                                    <p className="text-gray-500 font-medium">${product.price.toFixed(2)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-8 text-center sm:hidden">
                    <Link href="/shop">
                        <Button variant="outline" className="w-full">View All Products</Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
