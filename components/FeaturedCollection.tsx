import React from "react";
import { Button } from "./ui/button";
import { link } from "fs";
import { collections } from "@/lib/data";
import Image from "next/image";

const FeaturedCollection = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl md:4xl font-playfair">Featured Collections</h1>
                <Button variant="link" className="cursor-pointer">View All</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 cursor-pointer">
                {collections.map((collection) => (
                    <div
                        key={collection.id}
                        className="group relative aspect-[3/4] bg-secondary overflow-hidden rounded-lg"
                    >
                        <Image
                            src={collection.image}
                            alt={collection.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            priority
                        />

                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white bg-gradient-to-t from-black/60 to-transparent">
                            <h3 className="font-playfair text-xl mb-1">{collection.name}</h3>
                            <p className="font-playfair text-sm text-white/80">
                                {collection.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FeaturedCollection;
