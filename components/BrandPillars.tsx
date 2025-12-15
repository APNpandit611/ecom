import { Award, Leaf, Sparkles } from "lucide-react";
import React from "react";

const BrandPillars = () => {
  return (
    <section className="bg-[#EDEDEE]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between gap-16 px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col items-center gap-3">
          <div className="rounded-full p-5 bg-[#2A4B3A]/10 w-fit">
            <Leaf className="h-8 w-8 text-[#2A4B3A]" />
          </div>
          <p className="font-playfair text-xl">Sustainability</p>
          <div className="text-center opacity-60">
            Every piece is carefully selected for its environmental impact
          </div>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="rounded-full p-5 bg-[#2A4B3A]/10 w-fit">
            <Sparkles className="h-8 w-8 text-[#2A4B3A]" />
          </div>
          <p className="font-playfair text-xl">Finnish Designers</p>
          <div className="text-center opacity-60">
            Every piece is carefully selected for its environmental impact
          </div>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="rounded-full p-5 bg-[#2A4B3A]/10 w-fit">
            <Award className="h-8 w-8 text-[#2A4B3A]" />
          </div>
          <p className="font-playfair text-xl">Quiality Materials</p>
          <div className="text-center opacity-60">
            Every piece is carefully selected for its environmental impact
          </div>
        </div>


      </div>
    </section>
  );
};

export default BrandPillars;
