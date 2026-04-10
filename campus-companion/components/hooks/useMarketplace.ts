"use client";

import { useState, useEffect } from "react";
import { getFromStorage, STORAGE_KEYS } from "@/lib/storage";

export interface Product {
    id: string;
    title: string;
    price: string;
    category: string;
    image: string;
}

export function useMarketplace() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchProducts() {
            try {
                await new Promise(resolve => setTimeout(resolve, 500)); // Simulate delay
                const storedProducts = getFromStorage<Product[]>(STORAGE_KEYS.MARKETPLACE, []);
                setProducts(storedProducts);
            } catch (err) {
                console.error("Error fetching products:", err);
                setError("Failed to load marketplace items.");
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    return { products, loading, error };
}
