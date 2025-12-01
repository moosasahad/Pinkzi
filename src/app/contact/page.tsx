"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { MapPin, Phone, Mail } from "lucide-react";

interface FormData {
    name: string;
    email: string;
    message: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    message?: string;
}

export default function ContactPage() {
    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        message: "",
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const validate = (): boolean => {
        const newErrors: FormErrors = {};
        if (!formData.name.trim()) newErrors.name = "Name is required";
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email is invalid";
        }
        if (!formData.message.trim()) newErrors.message = "Message is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setIsSubmitting(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({ name: "", email: "", message: "" });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name as keyof FormErrors]) {
            setErrors((prev) => ({ ...prev, [name]: undefined }));
        }
    };

    return (
        <main className="min-h-screen bg-white py-12">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-secondary font-heading">Get in Touch</h1>
                    <p className="mt-4 text-gray-600">We'd love to hear from you. Send us a message or visit our store.</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Info & Map */}
                    <div className="space-y-8">
                        <div className="bg-pink-50 p-8 rounded-2xl">
                            <h2 className="text-2xl font-bold text-secondary mb-6">Contact Information</h2>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <MapPin className="text-primary mt-1" />
                                    <div>
                                        <h3 className="font-bold text-gray-900">Visit Us</h3>
                                        <p className="text-gray-600">123 Sparkle Avenue<br />New York, NY 10012</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <Mail className="text-primary mt-1" />
                                    <div>
                                        <h3 className="font-bold text-gray-900">Email Us</h3>
                                        <p className="text-gray-600">hello@pinkzy.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <Phone className="text-primary mt-1" />
                                    <div>
                                        <h3 className="font-bold text-gray-900">Call Us</h3>
                                        <p className="text-gray-600">+1 (555) 123-4567</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="h-64 bg-gray-200 rounded-2xl overflow-hidden relative">
                            <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-medium">
                                Map Placeholder
                            </div>
                            {/* In a real app, embed Google Maps iframe here */}
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                        <h2 className="text-2xl font-bold text-secondary mb-6">Send a Message</h2>
                        {isSuccess ? (
                            <div className="bg-green-50 text-green-800 p-4 rounded-lg text-center">
                                <p className="font-bold">Message Sent!</p>
                                <p className="text-sm mt-1">Thank you for reaching out. We'll get back to you shortly.</p>
                                <Button variant="ghost" onClick={() => setIsSuccess(false)} className="mt-4">Send another</Button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={`w-full rounded-lg border ${errors.name ? "border-red-500" : "border-gray-300"} px-4 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary`}
                                    />
                                    {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={`w-full rounded-lg border ${errors.email ? "border-red-500" : "border-gray-300"} px-4 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary`}
                                    />
                                    {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={4}
                                        value={formData.message}
                                        onChange={handleChange}
                                        className={`w-full rounded-lg border ${errors.message ? "border-red-500" : "border-gray-300"} px-4 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary`}
                                    />
                                    {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
                                </div>

                                <Button type="submit" className="w-full" disabled={isSubmitting}>
                                    {isSubmitting ? "Sending..." : "Send Message"}
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
