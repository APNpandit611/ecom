import { products } from "@/lib/data";
import Image from "next/image";
import React from "react";
import { Button } from "./ui/button";
import { ProductCard } from "./ProductCard";

const NewArrivals = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl md:4xl font-playfair">
                    New Arrivals
                </h1>
                <Button  variant="link" className="cursor-pointer">
                    View All
                </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 cursor-pointer">
                {products.slice(0, 4).map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    );
};

export default NewArrivals;
