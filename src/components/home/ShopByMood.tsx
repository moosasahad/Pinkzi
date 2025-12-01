import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const MOODS = [
    {
        id: "minimalist",
        title: "Minimalist",
        description: "Simple, elegant, and timeless.",
        imageUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
        link: "/shop?category=minimalist"
    },
    {
        id: "statement",
        title: "Statement Pieces",
        description: "Bold designs that turn heads.",
        imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
        link: "/shop?category=statement"
    },
    {
        id: "seasonal",
        title: "Seasonal Sale",
        description: "Limited time offers on favorites.",
        imageUrl: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=800",
        link: "/shop?sale=true"
    }
];

export function ShopByMood() {
    return (
        <section className="py-20 bg-pink-50/50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-secondary font-heading">Shop by Mood</h2>
                    <p className="mt-4 text-gray-600">Find the perfect piece to match your vibe.</p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {MOODS.map((mood) => (
                        <Link
                            key={mood.id}
                            href={mood.link}
                            className="group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <div className="aspect-[4/3] relative overflow-hidden">
                                <Image
                                    src={mood.imageUrl}
                                    alt={mood.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80" />
                                <div className="absolute bottom-0 left-0 p-6 text-white">
                                    <h3 className="text-2xl font-bold font-heading mb-2">{mood.title}</h3>
                                    <p className="text-white/90 text-sm mb-4 opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                                        {mood.description}
                                    </p>
                                    <span className="inline-flex items-center text-sm font-medium text-primary hover:text-white transition-colors">
                                        Explore <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                                    </span>
                                </div>
                            </div>
                            {/* Pink accent border on hover */}
                            <div className="absolute inset-0 border-2 border-transparent transition-colors duration-300 group-hover:border-primary rounded-2xl pointer-events-none" />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
