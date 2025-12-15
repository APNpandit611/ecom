export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  images: string[];
  description: string;
  category: string;
  sizes: string[];
  colors: string[];
  material: string;
  sustainability: string;
  origin: string;
  inStock: boolean;
  rating: number;
  reviews: number;
  featured?: boolean;
  newArrival?: boolean;
  bestSeller?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Organic Linen Shirt",
    brand: "Marimekko",
    price: 89.00,
    images: [
      "https://images.unsplash.com/photo-1687405181991-ac537513efdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGxpbmVuJTIwY2xvdGhpbmclMjBtaW5pbWFsfGVufDF8fHx8MTc2NDY2NzQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1617033298211-b89b07938433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwY2xvdGhpbmclMjBkZXRhaWx8ZW58MXx8fHwxNzY0NjY3NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "A timeless linen shirt crafted from 100% organic European linen. Perfect for layering or wearing alone.",
    category: "shirts",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Natural", "Sage", "Charcoal"],
    material: "100% Organic Linen",
    sustainability: "Made from organic European linen. GOTS certified.",
    origin: "Made in Finland",
    inStock: true,
    rating: 4.8,
    reviews: 24,
    featured: true,
    bestSeller: true
  },
  {
    id: "2",
    name: "Wool Blend Coat",
    brand: "Arket",
    price: 249.00,
    images: [
      "https://images.unsplash.com/photo-1621343342490-b0ab42b7fcdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FuZGluYXZpYW4lMjBmYXNoaW9uJTIwbW9kZWx8ZW58MXx8fHwxNzY0NjY3NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1643553687425-312938db86ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub3JkaWMlMjBsaWZlc3R5bGUlMjBmYXNoaW9ufGVufDF8fHx8MTc2NDY2NzQ4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "An elegant wool blend coat with a relaxed fit. Features sustainable recycled wool and a timeless silhouette.",
    category: "outerwear",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Camel", "Black", "Grey"],
    material: "70% Recycled Wool, 30% Organic Cotton",
    sustainability: "Made with recycled materials. Carbon neutral shipping.",
    origin: "Made in Estonia",
    inStock: true,
    rating: 4.9,
    reviews: 42,
    featured: true
  },
  {
    id: "3",
    name: "Cotton Jersey Dress",
    brand: "Samsoe Samsoe",
    price: 119.00,
    images: [
      "https://images.unsplash.com/photo-1643553687425-312938db86ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub3JkaWMlMjBsaWZlc3R5bGUlMjBmYXNoaW9ufGVufDF8fHx8MTc2NDY2NzQ4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1687405181991-ac537513efdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGxpbmVuJTIwY2xvdGhpbmclMjBtaW5pbWFsfGVufDF8fHx8MTc2NDY2NzQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "A versatile cotton jersey dress with a relaxed fit. Perfect for everyday wear.",
    category: "dresses",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Olive", "Cream"],
    material: "100% Organic Cotton",
    sustainability: "GOTS certified organic cotton. Fair trade production.",
    origin: "Made in Portugal",
    inStock: true,
    rating: 4.7,
    reviews: 18,
    newArrival: true
  },
  {
    id: "4",
    name: "Merino Wool Sweater",
    brand: "Nudie Jeans",
    price: 159.00,
    images: [
      "https://images.unsplash.com/photo-1715867125247-120c0fc4593b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwZmFicmljJTIwdGV4dHVyZXxlbnwxfHx8fDE3NjQ1ODcxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1617033298211-b89b07938433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwY2xvdGhpbmclMjBkZXRhaWx8ZW58MXx8fHwxNzY0NjY3NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Classic merino wool sweater with a crew neck. Soft, breathable, and temperature-regulating.",
    category: "knitwear",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Navy", "Charcoal", "Oatmeal"],
    material: "100% Merino Wool",
    sustainability: "Mulesing-free merino wool. Biodegradable.",
    origin: "Made in Lithuania",
    inStock: true,
    rating: 4.9,
    reviews: 56,
    bestSeller: true
  },
  {
    id: "5",
    name: "Organic Cotton Trousers",
    brand: "Filippa K",
    price: 139.00,
    images: [
      "https://images.unsplash.com/photo-1621343342490-b0ab42b7fcdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FuZGluYXZpYW4lMjBmYXNoaW9uJTIwbW9kZWx8ZW58MXx8fHwxNjY0NjY3NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1643553687425-312938db86ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub3JkaWMlMjBsaWZlc3R5bGUlMjBmYXNoaW9ufGVufDF8fHx8MTc2NDY2NzQ4M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Tailored trousers in premium organic cotton. A wardrobe essential for any season.",
    category: "trousers",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Beige", "Navy"],
    material: "100% Organic Cotton",
    sustainability: "GOTS certified. Zero waste production.",
    origin: "Made in Sweden",
    inStock: true,
    rating: 4.6,
    reviews: 31
  },
  {
    id: "6",
    name: "Linen Blend Blazer",
    brand: "Tiger of Sweden",
    price: 299.00,
    images: [
      "https://images.unsplash.com/photo-1687405181991-ac537513efdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGxpbmVuJTIwY2xvdGhpbmclMjBtaW5pbWFsfGVufDF8fHx8MTc2NDY2NzQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1617033298211-b89b07938433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwY2xvdGhpbmclMjBkZXRhaWx8ZW58MXx8fHwxNzY0NjY3NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "A sophisticated linen blend blazer with a contemporary fit. Perfect for both work and leisure.",
    category: "blazers",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Sand", "Black", "Grey"],
    material: "55% Linen, 45% Organic Cotton",
    sustainability: "Sustainably sourced linen. Responsible production.",
    origin: "Made in Italy",
    inStock: true,
    rating: 4.8,
    reviews: 27,
    featured: true
  },
  {
    id: "7",
    name: "Cashmere Turtleneck",
    brand: "Arket",
    price: 189.00,
    images: [
      "https://images.unsplash.com/photo-1638366271972-6d902f4fb098?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub3JkaWMlMjBrbml0d2VhcnxlbnwxfHx8fDE3NjQ2NjgzMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1636935621723-8f91b0cc56eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZmFzaGlvbiUyMG1vZGVsfGVufDF8fHx8MTc2NDY2ODMzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    description: "Luxurious cashmere turtleneck sweater. Incredibly soft and warm for cold Nordic days.",
    category: "knitwear",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Cream", "Camel", "Charcoal", "Forest"],
    material: "100% Cashmere",
    sustainability: "Sustainable cashmere sourced from Mongolia. Plastic-free packaging.",
    origin: "Made in Scotland",
    inStock: true,
    rating: 5.0,
    reviews: 89,
    bestSeller: true,
    featured: true
  },
  {
    id: "8",
    name: "Recycled Denim Jeans",
    brand: "Nudie Jeans",
    price: 129.00,
    images: [
      "https://images.unsplash.com/photo-1618901044418-854d1c7d880f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGRlbmltJTIwamVhbnN8ZW58MXx8fHwxNzY0NjY4MzMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1586363090844-099253d6a1cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwY290dG9uJTIwc2hpcnR8ZW58MXx8fHwxNzY0NTcyMTY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    description: "Classic straight fit jeans made from 80% recycled cotton. Durable and sustainable.",
    category: "denim",
    sizes: ["26", "28", "30", "32", "34", "36"],
    colors: ["Dark Indigo", "Mid Blue", "Black"],
    material: "80% Recycled Cotton, 20% Organic Cotton",
    sustainability: "Free repairs for life. Made with 80% recycled cotton.",
    origin: "Made in Italy",
    inStock: true,
    rating: 4.7,
    reviews: 103,
    bestSeller: true
  },
  {
    id: "9",
    name: "Silk Slip Dress",
    brand: "Filippa K",
    price: 199.00,
    images: [
      "https://images.unsplash.com/photo-1658251007077-cbf0edfe1a2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW5lbiUyMHN1bW1lciUyMGRyZXNzfGVufDF8fHx8MTc2NDY2ODMzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1636935621723-8f91b0cc56eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZmFzaGlvbiUyMG1vZGVsfGVufDF8fHx8MTc2NDY2ODMzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    description: "Elegant silk slip dress with adjustable straps. Perfect for special occasions or styled casually.",
    category: "dresses",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Champagne", "Black", "Sage"],
    material: "100% Peace Silk",
    sustainability: "Ahimsa silk - no harm to silkworms. Natural dyes.",
    origin: "Made in Denmark",
    inStock: true,
    rating: 4.9,
    reviews: 37,
    newArrival: true
  },
  {
    id: "10",
    name: "Quilted Puffer Jacket",
    brand: "Rains",
    price: 279.00,
    images: [
      "https://images.unsplash.com/photo-1618785572294-b5bce056372f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29sJTIwamFja2V0JTIwZmFzaGlvbnxlbnwxfHx8fDE3NjQ2NjgzMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1621343342490-b0ab42b7fcdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FuZGluYXZpYW4lMjBmYXNoaW9uJTIwbW9kZWx8ZW58MXx8fHwxNzY0NjY3NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Waterproof quilted puffer with recycled insulation. Perfect for Finnish winters.",
    category: "outerwear",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Forest Green", "Black", "Navy"],
    material: "100% Recycled Polyester with PFC-free coating",
    sustainability: "Made from recycled materials. Water-repellent without harmful chemicals.",
    origin: "Made in China",
    inStock: true,
    rating: 4.8,
    reviews: 64,
    newArrival: true
  },
  {
    id: "11",
    name: "Hemp Canvas Overshirt",
    brand: "Marimekko",
    price: 149.00,
    images: [
      "https://images.unsplash.com/photo-1586363090844-099253d6a1cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwY290dG9uJTIwc2hpcnR8ZW58MXx8fHwxNzY0NTcyMTY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1687405181991-ac537513efdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGxpbmVuJTIwY2xvdGhpbmclMjBtaW5pbWFsfGVufDF8fHx8MTc2NDY2NzQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Durable hemp canvas overshirt that gets better with age. Timeless utility style.",
    category: "shirts",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Natural", "Olive", "Charcoal"],
    material: "60% Hemp, 40% Organic Cotton",
    sustainability: "Hemp requires minimal water and no pesticides. Carbon negative production.",
    origin: "Made in Finland",
    inStock: true,
    rating: 4.7,
    reviews: 22
  },
  {
    id: "12",
    name: "Alpaca Wool Cardigan",
    brand: "Samsoe Samsoe",
    price: 169.00,
    images: [
      "https://images.unsplash.com/photo-1638366271972-6d902f4fb098?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub3JkaWMlMjBrbml0d2VhcnxlbnwxfHx8fDE3NjQ2NjgzMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1715867125247-120c0fc4593b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwZmFicmljJTIwdGV4dHVyZXxlbnwxfHx8fDE3NjQ1ODcxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Luxurious alpaca wool cardigan with wooden buttons. Incredibly warm and soft.",
    category: "knitwear",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Camel", "Grey Melange", "Cream"],
    material: "70% Alpaca Wool, 30% Merino Wool",
    sustainability: "Ethically sourced alpaca wool from Peru. Fair trade certified.",
    origin: "Made in Peru",
    inStock: true,
    rating: 4.9,
    reviews: 45,
    featured: true
  },
  {
    id: "13",
    name: "Tencel Wide Leg Trousers",
    brand: "Filippa K",
    price: 159.00,
    images: [
      "https://images.unsplash.com/photo-1636935621723-8f91b0cc56eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZmFzaGlvbiUyMG1vZGVsfGVufDF8fHx8MTc2NDY2ODMzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1621343342490-b0ab42b7fcdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FuZGluYXZpYW4lMjBmYXNoaW9uJTIwbW9kZWx8ZW58MXx8fHwxNjY0NjY3NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Flowing wide leg trousers in sustainable Tencel. Breathable and elegant drape.",
    category: "trousers",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Navy", "Taupe"],
    material: "100% Tencel Lyocell",
    sustainability: "Made from sustainably sourced wood pulp. Closed-loop production.",
    origin: "Made in Portugal",
    inStock: true,
    rating: 4.6,
    reviews: 28,
    newArrival: true
  },
  {
    id: "14",
    name: "Organic Cotton T-Shirt",
    brand: "Arket",
    price: 29.00,
    images: [
      "https://images.unsplash.com/photo-1586363090844-099253d6a1cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwY290dG9uJTIwc2hpcnR8ZW58MXx8fHwxNzY0NTcyMTY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1617033298211-b89b07938433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwY2xvdGhpbmclMjBkZXRhaWx8ZW58MXx8fHwxNzY0NjY3NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Essential organic cotton t-shirt. Perfect weight and fit for everyday wear.",
    category: "shirts",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["White", "Black", "Grey", "Navy", "Olive"],
    material: "100% Organic Cotton",
    sustainability: "GOTS certified. Fair trade production.",
    origin: "Made in Turkey",
    inStock: true,
    rating: 4.5,
    reviews: 156,
    bestSeller: true
  },
  {
    id: "15",
    name: "Wool Flannel Trousers",
    brand: "Tiger of Sweden",
    price: 189.00,
    images: [
      "https://images.unsplash.com/photo-1621343342490-b0ab42b7fcdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FuZGluYXZpYW4lMjBmYXNoaW9uJTIwbW9kZWx8ZW58MXx8fHwxNjY0NjY3NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1636935621723-8f91b0cc56eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZmFzaGlvbiUyMG1vZGVsfGVufDF8fHx8MTc2NDY2ODMzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    description: "Classic wool flannel trousers with a tapered fit. Timeless and versatile.",
    category: "trousers",
    sizes: ["44", "46", "48", "50", "52"],
    colors: ["Charcoal", "Navy", "Brown"],
    material: "100% Wool",
    sustainability: "Traceable wool from certified farms. Biodegradable.",
    origin: "Made in Italy",
    inStock: true,
    rating: 4.8,
    reviews: 33
  },
  {
    id: "16",
    name: "Leather Chelsea Boots",
    brand: "Tiger of Sweden",
    price: 349.00,
    images: [
      "https://images.unsplash.com/photo-1495579891230-9592c8ba6708?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwYm9vdHMlMjBmYXNoaW9ufGVufDF8fHx8MTc2NDY1MDY5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1540921304892-aae50a14c9a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FuZGluYXZpYW4lMjBhY2Nlc3Nvcmllc3xlbnwxfHx8fDE3NjQ2NjgzMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    description: "Premium leather Chelsea boots with Goodyear welted construction. Built to last.",
    category: "footwear",
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    colors: ["Black", "Brown"],
    material: "Full-grain Leather",
    sustainability: "Chrome-free tanned leather. Resoleable construction for longevity.",
    origin: "Made in Portugal",
    inStock: true,
    rating: 4.9,
    reviews: 71,
    bestSeller: true
  },
  {
    id: "17",
    name: "Merino Wool Scarf",
    brand: "Arket",
    price: 69.00,
    images: [
      "https://images.unsplash.com/photo-1540921304892-aae50a14c9a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FuZGluYXZpYW4lMjBhY2Nlc3Nvcmllc3xlbnwxfHx8fDE3NjQ2NjgzMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1715867125247-120c0fc4593b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwZmFicmljJTIwdGV4dHVyZXxlbnwxfHx8fDE3NjQ1ODcxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Soft merino wool scarf. Essential accessory for cold weather.",
    category: "accessories",
    sizes: ["One Size"],
    colors: ["Charcoal", "Camel", "Cream", "Forest Green"],
    material: "100% Merino Wool",
    sustainability: "Mulesing-free wool. Biodegradable natural fiber.",
    origin: "Made in Scotland",
    inStock: true,
    rating: 4.7,
    reviews: 94
  },
  {
    id: "18",
    name: "Recycled Nylon Backpack",
    brand: "Rains",
    price: 119.00,
    images: [
      "https://images.unsplash.com/photo-1540921304892-aae50a14c9a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FuZGluYXZpYW4lMjBhY2Nlc3Nvcmllc3xlbnwxfHx8fDE3NjQ2NjgzMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1618785572294-b5bce056372f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29sJTIwamFja2V0JTIwZmFzaGlvbnxlbnwxfHx8fDE3NjQ2NjgzMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    description: "Waterproof backpack made from recycled nylon. Minimalist Danish design.",
    category: "accessories",
    sizes: ["One Size"],
    colors: ["Black", "Forest Green", "Navy"],
    material: "100% Recycled Nylon",
    sustainability: "Made from fishing nets and industrial waste. PFC-free coating.",
    origin: "Made in China",
    inStock: true,
    rating: 4.8,
    reviews: 128,
    bestSeller: true
  },
  {
    id: "19",
    name: "Linen Midi Skirt",
    brand: "Marimekko",
    price: 99.00,
    images: [
      "https://images.unsplash.com/photo-1658251007077-cbf0edfe1a2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW5lbiUyMHN1bW1lciUyMGRyZXNzfGVufDF8fHx8MTc2NDY2ODMzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1687405181991-ac537513efdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGxpbmVuJTIwY2xvdGhpbmclMjBtaW5pbWFsfGVufDF8fHx8MTc2NDY2NzQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "A-line linen midi skirt with pockets. Perfect for summer days.",
    category: "skirts",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Natural", "Black", "Terracotta"],
    material: "100% European Linen",
    sustainability: "GOTS certified linen. Low water usage in production.",
    origin: "Made in Lithuania",
    inStock: true,
    rating: 4.6,
    reviews: 39,
    newArrival: true
  },
  {
    id: "20",
    name: "Wool Overcoat",
    brand: "Filippa K",
    price: 449.00,
    images: [
      "https://images.unsplash.com/photo-1621343342490-b0ab42b7fcdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FuZGluYXZpYW4lMjBmYXNoaW9uJTIwbW9kZWx8ZW58MXx8fHwxNjY0NjY3NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1618785572294-b5bce056372f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29sJTIwamFja2V0JTIwZmFzaGlvbnxlbnwxfHx8fDE3NjQ2NjgzMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    description: "Tailored wool overcoat with a classic silhouette. Investment piece for your wardrobe.",
    category: "outerwear",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Camel", "Navy", "Black"],
    material: "80% Wool, 20% Recycled Polyester",
    sustainability: "RWS certified wool. Made to last decades.",
    origin: "Made in Italy",
    inStock: true,
    rating: 5.0,
    reviews: 52,
    featured: true
  },
  {
    id: "21",
    name: "Organic Cotton Hoodie",
    brand: "Nudie Jeans",
    price: 119.00,
    images: [
      "https://images.unsplash.com/photo-1586363090844-099253d6a1cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwY290dG9uJTIwc2hpcnR8ZW58MXx8fHwxNzY0NTcyMTY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1617033298211-b89b07938433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwY2xvdGhpbmclMjBkZXRhaWx8ZW58MXx8fHwxNzY0NjY3NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    description: "Classic pullover hoodie in organic cotton. Comfortable and durable.",
    category: "knitwear",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Grey Melange", "Navy", "Oatmeal"],
    material: "100% Organic Cotton",
    sustainability: "GOTS certified. Free repairs offered.",
    origin: "Made in Portugal",
    inStock: true,
    rating: 4.7,
    reviews: 87,
    bestSeller: true
  },
  {
    id: "22",
    name: "Recycled Wool Beanie",
    brand: "Arket",
    price: 39.00,
    images: [
      "https://images.unsplash.com/photo-1540921304892-aae50a14c9a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FuZGluYXZpYW4lMjBhY2Nlc3Nvcmllc3xlbnwxfHx8fDE3NjQ2NjgzMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1638366271972-6d902f4fb098?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxub3JkaWMlMjBrbml0d2VhcnxlbnwxfHx8fDE3NjQ2NjgzMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    description: "Cozy recycled wool beanie. Perfect for Nordic winters.",
    category: "accessories",
    sizes: ["One Size"],
    colors: ["Black", "Charcoal", "Forest Green", "Burgundy"],
    material: "100% Recycled Wool",
    sustainability: "Made from recycled textile waste. Carbon neutral production.",
    origin: "Made in Latvia",
    inStock: true,
    rating: 4.5,
    reviews: 203
  },
  {
    id: "23",
    name: "Tencel Shirt Dress",
    brand: "Samsoe Samsoe",
    price: 139.00,
    images: [
      "https://images.unsplash.com/photo-1658251007077-cbf0edfe1a2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW5lbiUyMHN1bW1lciUyMGRyZXNzfGVufDF8fHx8MTc2NDY2ODMzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1636935621723-8f91b0cc56eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZmFzaGlvbiUyMG1vZGVsfGVufDF8fHx8MTc2NDY2ODMzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    description: "Flowing shirt dress in sustainable Tencel. Versatile and elegant.",
    category: "dresses",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Sage", "Black", "Terracotta"],
    material: "100% Tencel Lyocell",
    sustainability: "Made from sustainably harvested wood. Closed-loop production.",
    origin: "Made in Denmark",
    inStock: true,
    rating: 4.8,
    reviews: 41,
    newArrival: true
  },
  {
    id: "24",
    name: "Corduroy Work Jacket",
    brand: "Nudie Jeans",
    price: 179.00,
    images: [
      "https://images.unsplash.com/photo-1618785572294-b5bce056372f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29sJTIwamFja2V0JTIwZmFzaGlvbnxlbnwxfHx8fDE3NjQ2NjgzMzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1586363090844-099253d6a1cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwY290dG9uJTIwc2hpcnR8ZW58MXx8fHwxNzY0NTcyMTY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    description: "Classic corduroy work jacket with organic cotton. Vintage-inspired style.",
    category: "outerwear",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Sand", "Forest Green", "Brown"],
    material: "100% Organic Cotton Corduroy",
    sustainability: "GOTS certified. Free repairs for life.",
    origin: "Made in Tunisia",
    inStock: true,
    rating: 4.7,
    reviews: 58
  }
];

export const colorMap: Record<string, string> = {
  Natural: "var(--natural)",
  Charcoal: "var(--charcoal)",
  Cream: "var(--cream)",
  Oatmeal: "var(--oatmeal)",
  Beige: "var(--beige)",
  Sand: "var(--sand)",
  Grey: "var(--grey)",
  "Grey Melange": "var(--grey-melange)",
  White: "var(--white)",
  Black: "var(--black)",
  Taupe: "var(--taupe)",
  Camel: "var(--camel)",
  Terracotta: "var(--terracotta)",
  Brown: "var(--brown)",
  Champagne: "var(--champagne)",
  Sage: "var(--sage)",
  Olive: "var(--olive)",
  "Forest Green": "var(--forest-green)",
  Navy: "var(--navy)",
  "Dark Indigo": "var(--dark-indigo)",
  "Mid Blue": "var(--mid-blue)",
};

export interface Collection {
  id: string;
  name: string;
  description: string;
  image: string;
  productIds?: string[];
}

export const collections: Collection[] = [
  {
    id: "1",
    name: "The Linen Edit",
    description: "Breathable, sustainable linen pieces for every season",
    image: "https://images.unsplash.com/photo-1687405181991-ac537513efdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGxpbmVuJTIwY2xvdGhpbmclMjBtaW5pbWFsfGVufDF8fHx8MTc2NDY2NzQ4Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    productIds: ["1", "6", "11", "19"]
  },
  {
    id: "2",
    name: "Ethical Basics",
    description: "Timeless essentials made with care and integrity",
    image: "https://images.unsplash.com/photo-1617033298211-b89b07938433?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwY2xvdGhpbmclMjBkZXRhaWx8ZW58MXx8fHwxNzY0NjY3NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    productIds: ["14", "5", "21", "3"]
  },
  {
    id: "3",
    name: "Rainy Day Ready",
    description: "Weather-resistant pieces for Finnish climate",
    image: "https://images.unsplash.com/photo-1621343342490-b0ab42b7fcdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FuZGluYXZpYW4lMjBmYXNoaW9uJTIwbW9kZWx8ZW58MXx8fHwxNzY0NjY3NDgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    productIds: ["10", "2", "18", "16"]
  },
  {
    id: "4",
    name: "Winter Warmth",
    description: "Cozy layers for cold Nordic winters",
    image: "https://images.unsplash.com/photo-1715867125247-120c0fc4593b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwZmFicmljJTIwdGV4dHVyZXxlbnwxfHx8fDE3NjQ1ODcxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    productIds: ["7", "4", "12", "20", "22"]
  },
  {
    id: "5",
    name: "Spring Awakening",
    description: "Light layers for the changing seasons",
    image: "https://images.unsplash.com/photo-1658251007077-cbf0edfe1a2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW5lbiUyMHN1bW1lciUyMGRyZXNzfGVufDF8fHx8MTc2NDY2ODMzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    productIds: ["9", "23", "13", "1"]
  },
  {
    id: "6",
    name: "Sustainable Denim",
    description: "Eco-friendly denim made to last",
    image: "https://images.unsplash.com/photo-1618901044418-854d1c7d880f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGRlbmltJTIwamVhbnN8ZW58MXx8fHwxNzY0NjY4MzMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    productIds: ["8", "24"]
  }
];

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  count: number;
}

export const categories: Category[] = [
  { id: "1", name: "Outerwear", slug: "outerwear", count: 5 },
  { id: "2", name: "Knitwear", slug: "knitwear", count: 5 },
  { id: "3", name: "Shirts", slug: "shirts", count: 3 },
  { id: "4", name: "Trousers", slug: "trousers", count: 3 },
  { id: "5", name: "Dresses", slug: "dresses", count: 3 },
  { id: "6", name: "Denim", slug: "denim", count: 2 },
  { id: "7", name: "Blazers", slug: "blazers", count: 1 },
  { id: "8", name: "Skirts", slug: "skirts", count: 1 },
  { id: "9", name: "Accessories", slug: "accessories", count: 4 },
  { id: "10", name: "Footwear", slug: "footwear", count: 1 }
];

export interface Brand {
  id: string;
  name: string;
  description: string;
  country: string;
  productCount: number;
}

export const brands: Brand[] = [
  {
    id: "1",
    name: "Marimekko",
    description: "Finnish design house known for bold prints and sustainable practices",
    country: "Finland",
    productCount: 3
  },
  {
    id: "2",
    name: "Arket",
    description: "Modern-day market offering essential products for everyday life",
    country: "Sweden",
    productCount: 5
  },
  {
    id: "3",
    name: "Filippa K",
    description: "Swedish fashion brand with a focus on timeless design and sustainability",
    country: "Sweden",
    productCount: 5
  },
  {
    id: "4",
    name: "Nudie Jeans",
    description: "Swedish denim brand committed to organic cotton and fair production",
    country: "Sweden",
    productCount: 4
  },
  {
    id: "5",
    name: "Samsoe Samsoe",
    description: "Contemporary fashion brand from Copenhagen with a Scandinavian touch",
    country: "Denmark",
    productCount: 3
  },
  {
    id: "6",
    name: "Tiger of Sweden",
    description: "Premium Swedish fashion house known for quality tailoring",
    country: "Sweden",
    productCount: 3
  },
  {
    id: "7",
    name: "Rains",
    description: "Danish contemporary rainwear brand redefining the category",
    country: "Denmark",
    productCount: 2
  }
];

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
  helpful: number;
}

export const reviews: Review[] = [
  {
    id: "1",
    productId: "1",
    userName: "Aino K.",
    rating: 5,
    title: "Perfect summer shirt",
    comment: "This linen shirt is exactly what I was looking for. The quality is outstanding and it's incredibly comfortable. Love that it's made in Finland!",
    date: "2024-11-15",
    verified: true,
    helpful: 12
  },
  {
    id: "2",
    productId: "7",
    userName: "Lars S.",
    rating: 5,
    title: "Worth every penny",
    comment: "The cashmere is incredibly soft. Best turtleneck I've ever owned. Fits true to size.",
    date: "2024-11-10",
    verified: true,
    helpful: 24
  },
  {
    id: "3",
    productId: "8",
    userName: "Maria L.",
    rating: 5,
    title: "Great sustainable jeans",
    comment: "Finally found jeans that fit well and are eco-friendly. The free repair service is a great bonus!",
    date: "2024-11-05",
    verified: true,
    helpful: 18
  },
  {
    id: "4",
    productId: "2",
    userName: "Henrik M.",
    rating: 5,
    title: "Beautiful coat",
    comment: "The quality of this coat is exceptional. Perfect for Finnish winters and the recycled wool is a nice touch.",
    date: "2024-10-28",
    verified: true,
    helpful: 9
  },
  {
    id: "5",
    productId: "16",
    userName: "Sofia H.",
    rating: 5,
    title: "Investment piece",
    comment: "These boots are built to last. Goodyear welted construction means I can wear them for years. Highly recommend!",
    date: "2024-10-20",
    verified: true,
    helpful: 31
  }
];

export interface ShippingMethod {
  id: string;
  name: string;
  description: string;
  price: number;
  estimatedDays: string;
  carrier: string;
}

export const shippingMethods: ShippingMethod[] = [
  {
    id: "1",
    name: "Posti Home Delivery",
    description: "Standard home delivery",
    price: 4.90,
    estimatedDays: "2-4",
    carrier: "Posti"
  },
  {
    id: "2",
    name: "Posti Parcel Locker",
    description: "Pick up from nearest parcel locker",
    price: 3.90,
    estimatedDays: "1-3",
    carrier: "Posti"
  },
  {
    id: "3",
    name: "Matkahuolto Pickup",
    description: "Pick up from Matkahuolto service point",
    price: 4.50,
    estimatedDays: "2-5",
    carrier: "Matkahuolto"
  },
  {
    id: "4",
    name: "Express Delivery",
    description: "Next business day delivery",
    price: 9.90,
    estimatedDays: "1",
    carrier: "Posti Express"
  },
  {
    id: "5",
    name: "Free Shipping",
    description: "Free on orders over €100",
    price: 0,
    estimatedDays: "3-5",
    carrier: "Posti"
  }
];

export interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  icon: string;
  type: "card" | "wallet" | "bank" | "invoice";
}

export const paymentMethods: PaymentMethod[] = [
  {
    id: "1",
    name: "Credit/Debit Card",
    description: "Visa, Mastercard, American Express",
    icon: "CreditCard",
    type: "card"
  },
  {
    id: "2",
    name: "Klarna",
    description: "Pay now, pay later, or split into installments",
    icon: "Klarna",
    type: "wallet"
  },
  {
    id: "3",
    name: "Pivo",
    description: "Mobile payment with Pivo",
    icon: "Smartphone",
    type: "wallet"
  },
  {
    id: "4",
    name: "Siirto",
    description: "Instant bank transfer with Siirto",
    icon: "Smartphone",
    type: "wallet"
  },
  {
    id: "5",
    name: "Online Banking",
    description: "All Finnish banks supported",
    icon: "Building",
    type: "bank"
  },
  {
    id: "6",
    name: "Invoice",
    description: "Pay within 14 days",
    icon: "FileText",
    type: "invoice"
  }
];

export interface SustainabilityCertification {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export const sustainabilityCertifications: SustainabilityCertification[] = [
  {
    id: "1",
    name: "GOTS Certified",
    description: "Global Organic Textile Standard certification",
    icon: "Leaf"
  },
  {
    id: "2",
    name: "Fair Trade",
    description: "Fair Trade certified production",
    icon: "Heart"
  },
  {
    id: "3",
    name: "Carbon Neutral",
    description: "Carbon neutral production and shipping",
    icon: "Cloud"
  },
  {
    id: "4",
    name: "Recycled Materials",
    description: "Made from recycled or upcycled materials",
    icon: "Recycle"
  },
  {
    id: "5",
    name: "Biodegradable",
    description: "100% biodegradable natural fibers",
    icon: "Sprout"
  },
  {
    id: "6",
    name: "Vegan",
    description: "No animal products or testing",
    icon: "HeartHandshake"
  }
];

export const translations = {
  en: {
    home: "Home",
    shop: "Shop",
    about: "About",
    contact: "Contact",
    search: "Search",
    cart: "Cart",
    checkout: "Checkout",
    productDetail: "Product Detail",
    addToCart: "Add to Cart",
    addToFavorites: "Add to Favorites",
    size: "Size",
    color: "Color",
    material: "Material",
    sustainability: "Sustainability",
    origin: "Origin",
    description: "Description",
    detailsAndFit: "Details & Fit",
    reviews: "Reviews",
    completeTheLook: "Complete the Look",
    filters: "Filters",
    sortBy: "Sort By",
    price: "Price",
    brand: "Brand",
    category: "Category",
    newArrivals: "New Arrivals",
    featuredCollections: "Featured Collections",
    shopNow: "Shop Now",
    viewAll: "View All",
    subtotal: "Subtotal",
    shipping: "Shipping",
    total: "Total",
    proceedToCheckout: "Proceed to Checkout",
    continueShopping: "Continue Shopping",
    tagline: "Ajatuksella valittu.",
    heroTitle: "Thoughtfully Chosen",
    heroSubtitle: "Sustainable Nordic fashion for the conscious consumer",
    freeShipping: "Free shipping on orders over €100",
    secureShopping: "Secure shopping with SSL encryption",
    sustainableChoice: "Curated sustainable brands"
  },
  fi: {
    home: "Etusivu",
    shop: "Kauppa",
    about: "Meistä",
    contact: "Yhteystiedot",
    search: "Haku",
    cart: "Ostoskori",
    checkout: "Kassa",
    productDetail: "Tuotetiedot",
    addToCart: "Lisää ostoskoriin",
    addToFavorites: "Lisää suosikkeihin",
    size: "Koko",
    color: "Väri",
    material: "Materiaali",
    sustainability: "Kestävyys",
    origin: "Alkuperä",
    description: "Kuvaus",
    detailsAndFit: "Tiedot ja istuvuus",
    reviews: "Arvostelut",
    completeTheLook: "Täydennä lookisi",
    filters: "Suodattimet",
    sortBy: "Järjestä",
    price: "Hinta",
    brand: "Brändi",
    category: "Kategoria",
    newArrivals: "Uutuudet",
    featuredCollections: "Kokoelmat",
    shopNow: "Osta nyt",
    viewAll: "Näytä kaikki",
    subtotal: "Välisumma",
    shipping: "Toimitus",
    total: "Yhteensä",
    proceedToCheckout: "Siirry kassalle",
    continueShopping: "Jatka ostoksia",
    tagline: "Ajatuksella valittu.",
    heroTitle: "Ajatuksella valittu",
    heroSubtitle: "Kestävää pohjoismaista muotia tietoiselle kuluttajalle",
    freeShipping: "Ilmainen toimitus yli 100€ tilauksiin",
    secureShopping: "Turvallinen ostaminen SSL-salauksella",
    sustainableChoice: "Valikoituja kestäviä brändejä"
  },
  sv: {
    home: "Hem",
    shop: "Handla",
    about: "Om oss",
    contact: "Kontakt",
    search: "Sök",
    cart: "Varukorg",
    checkout: "Kassa",
    productDetail: "Produktdetaljer",
    addToCart: "Lägg i varukorgen",
    addToFavorites: "Lägg till favoriter",
    size: "Storlek",
    color: "Färg",
    material: "Material",
    sustainability: "Hållbarhet",
    origin: "Ursprung",
    description: "Beskrivning",
    detailsAndFit: "Detaljer och passform",
    reviews: "Recensioner",
    completeTheLook: "Komplettera looken",
    filters: "Filter",
    sortBy: "Sortera efter",
    price: "Pris",
    brand: "Varumärke",
    category: "Kategori",
    newArrivals: "Nyheter",
    featuredCollections: "Utvalda kollektioner",
    shopNow: "Handla nu",
    viewAll: "Visa alla",
    subtotal: "Delsumma",
    shipping: "Frakt",
    total: "Totalt",
    proceedToCheckout: "Gå till kassan",
    continueShopping: "Fortsätt handla",
    tagline: "Omtänksamt vald.",
    heroTitle: "Omtänksamt vald",
    heroSubtitle: "Hållbart nordiskt mode för den medvetna konsumenten",
    freeShipping: "Fri frakt på beställningar över €100",
    secureShopping: "Säker shopping med SSL-kryptering",
    sustainableChoice: "Utvalda hållbara varumärken"
  }
};

// Helper functions
export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};

export const getProductsByBrand = (brand: string): Product[] => {
  return products.filter(product => product.brand === brand);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product => product.featured);
};

export const getNewArrivals = (): Product[] => {
  return products.filter(product => product.newArrival);
};

export const getBestSellers = (): Product[] => {
  return products.filter(product => product.bestSeller);
};

export const getReviewsForProduct = (productId: string): Review[] => {
  return reviews.filter(review => review.productId === productId);
};

export const getProductsByCollection = (collectionId: string): Product[] => {
  const collection = collections.find(c => c.id === collectionId);
  if (!collection || !collection.productIds) return [];
  return products.filter(product => collection.productIds?.includes(product.id));
};

// Filter and sort functions
export const filterProducts = (
  products: Product[],
  filters: {
    categories?: string[];
    brands?: string[];
    priceRange?: [number, number];
    inStockOnly?: boolean;
    sustainability?: string[];
  }
): Product[] => {
  let filtered = [...products];

  if (filters.categories && filters.categories.length > 0) {
    filtered = filtered.filter(p => filters.categories?.includes(p.category));
  }

  if (filters.brands && filters.brands.length > 0) {
    filtered = filtered.filter(p => filters.brands?.includes(p.brand));
  }

  if (filters.priceRange) {
    filtered = filtered.filter(
      p => p.price >= filters.priceRange![0] && p.price <= filters.priceRange![1]
    );
  }

  if (filters.inStockOnly) {
    filtered = filtered.filter(p => p.inStock);
  }

  return filtered;
};

export const sortProducts = (
  products: Product[],
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'name' | 'rating' | 'newest'
): Product[] => {
  const sorted = [...products];

  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'newest':
      return sorted.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
    case 'featured':
    default:
      return sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }
};