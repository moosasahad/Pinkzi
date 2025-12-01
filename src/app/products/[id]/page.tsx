import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Product } from "@/types";
import { ProductCard } from "@/components/shop/ProductCard";
import { AddToCartButton } from "@/components/product/AddToCartButton"; // We'll create this client component

// Mock data (duplicated for now, ideally shared)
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
];

async function getProduct(id: string): Promise<Product | undefined> {
    return PRODUCTS.find((p) => p.id === Number(id));
}

async function getRelatedProducts(category?: string, currentId?: number): Promise<Product[]> {
    return PRODUCTS.filter(p => p.category === category && p.id !== currentId).slice(0, 4);
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = await getProduct(id);

    if (!product) {
        notFound();
    }

    const relatedProducts = await getRelatedProducts(product.category, product.id);

    return (
        <main className="min-h-screen bg-white py-12">
            <div className="container mx-auto px-4">
                {/* Breadcrumb */}
                <div className="mb-8 text-sm text-gray-500">
                    <Link href="/" className="hover:text-primary">Home</Link>
                    <span className="mx-2">/</span>
                    <Link href="/shop" className="hover:text-primary">Shop</Link>
                    <span className="mx-2">/</span>
                    <span className="text-gray-900 font-medium">{product.name}</span>
                </div>

                <div className="grid md:grid-cols-2 gap-12 mb-20">
                    {/* Image */}
                    <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-50 border border-gray-100">
                        <Image
                            src={product.imageUrl}
                            alt={product.name}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>

                    {/* Details */}
                    <div className="flex flex-col justify-center">
                        <h1 className="text-4xl font-bold text-secondary font-heading mb-4">{product.name}</h1>
                        <p className="text-2xl font-bold text-primary-dark mb-6">${product.price.toFixed(2)}</p>

                        <div className="prose prose-pink text-gray-600 mb-8">
                            <p>
                                Elevate your style with this stunning {product.name}. Handcrafted with precision and care,
                                this piece embodies the essence of modern elegance. Perfect for any occasion, from casual outings to formal events.
                            </p>
                            <ul className="mt-4 list-disc list-inside space-y-2">
                                <li>Premium materials</li>
                                <li>Handcrafted design</li>
                                <li>Hypoallergenic</li>
                                <li>Includes luxury gift box</li>
                            </ul>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <AddToCartButton product={product} />
                        </div>

                        {/* Additional Info */}
                        <div className="mt-12 border-t border-gray-100 pt-8 grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <h4 className="font-bold text-gray-900 mb-2">Shipping</h4>
                                <p className="text-gray-500">Free shipping on orders over $100</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 mb-2">Returns</h4>
                                <p className="text-gray-500">30-day money-back guarantee</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <section>
                        <h2 className="text-2xl font-bold text-secondary font-heading mb-8">You May Also Like</h2>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {relatedProducts.map((p) => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </main>
    );
}
