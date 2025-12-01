import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { TrendingProducts } from "@/components/home/TrendingProducts";
import { ShopByMood } from "@/components/home/ShopByMood";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative flex h-[600px] items-center justify-center overflow-hidden bg-pink-50">
        <div className="absolute inset-0 z-0 opacity-50">
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 to-transparent z-10" />
          {/* Abstract background or image could go here */}
          <div className="h-full w-full bg-[url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center" />
        </div>

        <div className="container relative z-20 mx-auto px-4 text-center md:text-left">
          <div className="max-w-xl animate-slide-up">
            <h1 className="text-5xl font-bold leading-tight text-secondary font-heading md:text-6xl">
              Discover Your <span className="text-primary-dark">Inner Sparkle</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              Handcrafted jewelry designed to elevate your everyday style.
              Experience the elegance of Pinkzy.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
              <Link href="/shop">
                <Button size="lg" className="shadow-lg hover:shadow-xl">Shop Collection</Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg">Our Story</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Products Section */}
      <TrendingProducts />

      {/* Shop By Mood Section */}
      <ShopByMood />
    </main>
  );
}
