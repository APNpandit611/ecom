import Image from "next/image";
import React from "react";
import { Button } from "./ui/button";

const HeroSection = () => {
    return (
        <section className="relative w-full h-[80vh]">
            <Image
                src="https://images.unsplash.com/photo-1604951680546-33546c38f30d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5uaXNoJTIwZm9yZXN0JTIwbmF0dXJlJTIwbWluaW1hbHxlbnwxfHx8fDE3NjQ2Njc0ODF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Hero background"
                fill // <— BEST for hero backgrounds
                className="object-cover"
                priority // <— hero images load fast
            />
            <div className="absolute z-10 bottom-50 left-10">
                <h1 className="text-4xl md:text-6xl mb-6 text-white font-playfair">Thoughtfully Chosen</h1>
                <p className="text-xl md:text-2xl mb-8 text-white/90">Sustainable Nordic fashion for the conscious consumer</p>
                <Button className="bg-white text-primary hover:bg-white/90 cursor-pointer">
                    Shop Now
                </Button>
            </div>
        </section>
    );
};

export default HeroSection;
