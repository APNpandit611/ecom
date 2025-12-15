"use client"
import { Heart } from "lucide-react";
import { colorMap, Product } from "../lib/data";
import { Button } from "./ui/button";
import { useState } from "react";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
  onProductClick?: (productId: string) => void;
}

export function ProductCard({ product, onProductClick }: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  return (
    <div 
      className="group cursor-pointer"
    //   onClick={() => onProductClick(product.id)}
    >
      <div 
        className="relative aspect-[3/4] bg-secondary mb-3 overflow-hidden rounded"
        onMouseEnter={() => {
          if (product.images.length > 1) {
            setCurrentImage(1);
          }
        }}
        onMouseLeave={() => setCurrentImage(0)}
      >
        <Image
          src={product.images[currentImage]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          fill
        />
        
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 bg-white/90 hover:bg-white cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
        >
          <Heart 
            className={`h-5 w-5 ${isFavorite ? 'fill-red-800 text-destructive' : ''}`} 
          />
        </Button>

        {/* Color swatches if available */}
        {product.colors.length > 1 && (
          <div className="absolute bottom-3 left-3 flex gap-2">
            {product.colors.slice(0, 3).map((color, index) => (
              <div
                key={index}
                className={`w-6 h-6 rounded-full border-2 border-white shadow-sm`}
                style={{ backgroundColor: colorMap[color]}}
              />
            ))}
          </div>
        )}
      </div>

      <div className="space-y-1">
        <p className="text-sm text-muted-foreground">{product.brand}</p>
        <h4 className="group-hover:text-primary transition-colors">{product.name}</h4>
        <p className="text-foreground">€{product.price.toFixed(2)}</p>
        {product.rating && (
          <div className="flex items-center gap-2 text-sm">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={i < Math.floor(product.rating) ? 'text-primary' : 'text-muted-foreground'}>
                  ★
                </span>
              ))}
            </div>
            <span className="text-muted-foreground">({product.reviews})</span>
          </div>
        )}
      </div>
    </div>
  );
}
