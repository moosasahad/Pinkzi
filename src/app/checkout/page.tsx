"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { CheckCircle, CreditCard, Truck } from "lucide-react";

export default function CheckoutPage() {
    const router = useRouter();
    const { items, cartTotal, clearCart } = useCart();
    const [isProcessing, setIsProcessing] = useState(false);
    const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success

    if (items.length === 0 && step !== 3) {
        router.push("/cart");
        return null;
    }

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);
        // Mock API call
        await new Promise((resolve) => setTimeout(resolve, 1500));
        clearCart();
        setStep(3);
        setIsProcessing(false);
    };

    if (step === 3) {
        return (
            <main className="flex min-h-[60vh] flex-col items-center justify-center bg-white px-4 text-center">
                <div className="mb-6 rounded-full bg-green-50 p-6">
                    <CheckCircle className="h-16 w-16 text-green-500" />
                </div>
                <h1 className="text-3xl font-bold text-secondary font-heading">Order Placed Successfully!</h1>
                <p className="mt-4 max-w-md text-gray-500">
                    Thank you for your purchase. We've sent a confirmation email to your inbox.
                    Your order ID is #ORD-{Math.floor(Math.random() * 10000)}.
                </p>
                <Button
                    className="mt-8"
                    onClick={() => router.push("/shop")}
                >
                    Continue Shopping
                </Button>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-4">
                <h1 className="mb-8 text-3xl font-bold text-secondary font-heading">Checkout</h1>

                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Checkout Form */}
                    <div className="lg:col-span-2">
                        <form onSubmit={handlePlaceOrder} className="space-y-8">
                            {/* Shipping Section */}
                            <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-primary">
                                        <Truck className="h-5 w-5" />
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900">Shipping Information</h2>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="sm:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700">Full Name</label>
                                        <input type="text" required className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700">Address</label>
                                        <input type="text" required className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">City</label>
                                        <input type="text" required className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Postal Code</label>
                                        <input type="text" required className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                                    </div>
                                </div>
                            </div>

                            {/* Payment Section */}
                            <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-primary">
                                        <CreditCard className="h-5 w-5" />
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900">Payment Method</h2>
                                </div>

                                <div className="space-y-4">
                                    <div className="rounded-lg border border-primary bg-pink-50 p-4 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <input type="radio" checked readOnly className="h-4 w-4 text-primary border-gray-300 focus:ring-primary" />
                                            <span className="font-medium text-gray-900">Credit Card</span>
                                        </div>
                                        <div className="flex gap-2">
                                            <div className="h-6 w-10 bg-gray-200 rounded"></div>
                                            <div className="h-6 w-10 bg-gray-200 rounded"></div>
                                        </div>
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700">Card Number</label>
                                            <input type="text" placeholder="0000 0000 0000 0000" required className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Expiry Date</label>
                                            <input type="text" placeholder="MM/YY" required className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">CVC</label>
                                            <input type="text" placeholder="123" required className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <Button
                                type="submit"
                                size="lg"
                                className="w-full text-lg shadow-lg hover:shadow-xl"
                                disabled={isProcessing}
                            >
                                {isProcessing ? "Processing..." : `Pay $${cartTotal.toFixed(2)}`}
                            </Button>
                        </form>
                    </div>

                    {/* Order Summary Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 sticky top-24">
                            <h2 className="text-xl font-bold text-gray-900 font-heading mb-6">Order Summary</h2>

                            <div className="space-y-4 max-h-80 overflow-y-auto mb-6 pr-2 custom-scrollbar">
                                {items.map((item) => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md bg-gray-100 relative">
                                            {/* Ideally use Image component here but for simplicity in map */}
                                            <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-sm font-medium text-gray-900 line-clamp-2">{item.name}</h4>
                                            <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                            <p className="text-sm font-medium text-primary-dark">${(item.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-gray-100 pt-4 space-y-2">
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Subtotal</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>Shipping</span>
                                    <span className="text-green-600">Free</span>
                                </div>
                                <div className="flex justify-between text-lg font-bold text-gray-900 pt-2 border-t border-gray-100 mt-2">
                                    <span>Total</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
