"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { User, Package, Heart, LogOut } from "lucide-react";

export default function ProfilePage() {
    // Mock user data
    const user = {
        name: "Jane Doe",
        email: "jane@example.com",
        joinDate: "December 2023",
    };

    const orders = [
        {
            id: "#ORD-1234",
            date: "Dec 1, 2025",
            status: "Delivered",
            total: 129.00,
            items: ["Rose Gold Diamond Ring"],
        },
        {
            id: "#ORD-1235",
            date: "Nov 28, 2025",
            status: "Processing",
            total: 89.00,
            items: ["Pink Sapphire Necklace"],
        },
    ];

    return (
        <main className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-4">
                <div className="grid gap-8 lg:grid-cols-4">
                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
                            <div className="flex flex-col items-center text-center">
                                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-pink-100 text-primary">
                                    <User className="h-10 w-10" />
                                </div>
                                <h2 className="text-xl font-bold text-secondary">{user.name}</h2>
                                <p className="text-sm text-gray-500">{user.email}</p>
                                <p className="mt-2 text-xs text-gray-400">Member since {user.joinDate}</p>
                            </div>

                            <div className="mt-8 space-y-2">
                                <Button variant="outline" className="w-full justify-start gap-2 border-none bg-pink-50 text-primary hover:bg-pink-100">
                                    <Package className="h-4 w-4" />
                                    Orders
                                </Button>
                                <Button variant="ghost" className="w-full justify-start gap-2 text-gray-600 hover:bg-gray-50 hover:text-secondary">
                                    <Heart className="h-4 w-4" />
                                    Wishlist
                                </Button>
                                <div className="my-2 border-t border-gray-100" />
                                <Link href="/login">
                                    <Button variant="ghost" className="w-full justify-start gap-2 text-red-500 hover:bg-red-50 hover:text-red-600">
                                        <LogOut className="h-4 w-4" />
                                        Sign Out
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
                            <h2 className="mb-6 text-2xl font-bold text-secondary font-heading">Recent Orders</h2>

                            <div className="space-y-6">
                                {orders.map((order) => (
                                    <div key={order.id} className="rounded-xl border border-gray-100 p-6 transition-shadow hover:shadow-md">
                                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                                            <div>
                                                <div className="flex items-center gap-3">
                                                    <h3 className="font-bold text-gray-900">{order.id}</h3>
                                                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${order.status === "Delivered"
                                                            ? "bg-green-100 text-green-800"
                                                            : "bg-blue-100 text-blue-800"
                                                        }`}>
                                                        {order.status}
                                                    </span>
                                                </div>
                                                <p className="mt-1 text-sm text-gray-500">Placed on {order.date}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold text-gray-900">${order.total.toFixed(2)}</p>
                                                <p className="text-sm text-gray-500">{order.items.length} item(s)</p>
                                            </div>
                                        </div>
                                        <div className="mt-4 border-t border-gray-50 pt-4">
                                            <p className="text-sm text-gray-600">
                                                <span className="font-medium">Items:</span> {order.items.join(", ")}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
