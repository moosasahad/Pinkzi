import Image from "next/image";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white">
            {/* Hero */}
            <section className="relative h-[400px] flex items-center justify-center bg-pink-50">
                <div className="container mx-auto px-4 text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold text-secondary font-heading mb-4">Our Story</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Crafting moments of elegance and joy, one piece at a time.
                    </p>
                </div>
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10" />
            </section>

            {/* Mission */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
                            <Image
                                src="https://images.unsplash.com/photo-1589128777073-263566ae5e4d?auto=format&fit=crop&q=80&w=800"
                                alt="Jewelry crafting"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold text-secondary font-heading mb-6">Designed for the Dreamer</h2>
                            <p className="text-gray-600 mb-4 leading-relaxed">
                                Pinkzy began with a simple idea: that jewelry should be more than just an accessory—it should be an expression of your inner sparkle.
                                Founded in 2023, we set out to create pieces that blend timeless elegance with modern playfulness.
                            </p>
                            <p className="text-gray-600 mb-4 leading-relaxed">
                                Every piece in our collection is thoughtfully designed and meticulously crafted. We believe in the power of the color pink to inspire joy,
                                warmth, and confidence. That's why you'll find our signature "Soft Pink" woven throughout our brand and designs.
                            </p>
                            <div className="mt-8 p-6 bg-pink-50 rounded-xl border border-pink-100">
                                <h3 className="font-bold text-secondary mb-2">Our Promise</h3>
                                <p className="text-sm text-gray-600">
                                    We are committed to ethical sourcing and sustainable practices. When you wear Pinkzy, you can feel good about looking good.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-secondary font-heading">Meet the Team</h2>
                        <p className="mt-4 text-gray-600">The creative minds behind the sparkle.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                                <div className="w-24 h-24 mx-auto bg-pink-100 rounded-full mb-4 overflow-hidden relative">
                                    {/* Placeholder for team member image */}
                                    <div className="absolute inset-0 flex items-center justify-center text-pink-300 font-bold text-2xl">
                                        {i === 1 ? "JS" : i === 2 ? "AM" : "KL"}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 text-center">
                                    {i === 1 ? "Jane Smith" : i === 2 ? "Alice Miller" : "Kate Lewis"}
                                </h3>
                                <p className="text-primary text-center text-sm font-medium mb-4">
                                    {i === 1 ? "Founder & Lead Designer" : i === 2 ? "Head of Marketing" : "Customer Experience"}
                                </p>
                                <p className="text-gray-500 text-center text-sm">
                                    Passionate about bringing beauty into the world through design and creativity.
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
