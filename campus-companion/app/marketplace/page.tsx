"use client";

import Navbar from "@/components/Navbar";
import { ShoppingBag, PlusCircle, Loader2 } from "lucide-react";
import { useMarketplace } from "@/components/hooks/useMarketplace";

export default function MarketplacePage() {
    const { products, loading, error } = useMarketplace();

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center text-red-600">
                {error}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50" >
            <Navbar />
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-gray-900">Campus Marketplace</h1>
                    <button className="flex items-center rounded-md bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Sell Item
                    </button>
                </div>

                {products.length === 0 ? (
                    <div className="text-center py-12">
                        <ShoppingBag className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No items listed</h3>
                        <p className="mt-1 text-sm text-gray-500">Be the first to list something for sale!</p>
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100 transition-all hover:shadow-md hover:border-primary/20"
                            >
                                <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden bg-gray-100 lg:aspect-none group-hover:opacity-90 lg:h-56">
                                    {/* Placeholder for real image */}
                                    <div className="flex h-full w-full items-center justify-center bg-secondary-container/30 text-secondary">
                                        <ShoppingBag className="h-12 w-12" />
                                    </div>
                                </div>
                                <div className="flex flex-1 flex-col justify-between p-4">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-base font-medium text-gray-900">
                                                <a href="#">
                                                    <span aria-hidden="true" className="absolute inset-0" />
                                                    {product.title}
                                                </a>
                                            </h3>
                                            <p className="mt-1 text-sm text-gray-500">{product.category}</p>
                                        </div>
                                        <p className="text-base font-bold text-primary">{product.price}</p>
                                    </div>
                                    <div className="mt-4">
                                        <span className="inline-flex items-center rounded-full bg-surface-variant px-2.5 py-0.5 text-xs font-medium text-on-surface-variant border border-outline/20">
                                            View Item
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div >
    );
}
