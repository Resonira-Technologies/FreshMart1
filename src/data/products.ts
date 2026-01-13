export interface ProductVariant {
  id: string;
  weight: string;
  price: number;
  originalPrice?: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  originalPrice?: number;
  unit: string;
  image: string;
  inStock: boolean;
  rating: number;
  reviews: number;
  brand: string;
  description: string;
  nutritionalInfo?: string;
  variants?: ProductVariant[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
  subcategories: string[];
}

export const categories: Category[] = [
  {
    id: "rice",
    name: "Rice",
    icon: "🍚",
    image: "/images/category-rice.png",
    subcategories: ["Brown Rice", "White Rice", "Basmati", "Raw Rice", "Parboiled Rice"]
  },
  {
    id: "pulses",
    name: "Pulses",
    icon: "🫘",
    image: "/images/category-pulses.png",
    subcategories: ["Toor Dal", "Moong Dal", "Chana Dal", "Urad Dal", "Masoor Dal"]
  },
  {
    id: "dry-fruits",
    name: "Dry Fruits & Nuts",
    icon: "🥜",
    image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400",
    subcategories: ["Almonds", "Cashews", "Raisins", "Walnuts", "Dates"]
  },
  {
    id: "vegetables",
    name: "Vegetables",
    icon: "🥬",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400",
    subcategories: ["Leafy Vegetables", "Root Vegetables", "Seasonal Vegetables"]
  },
  {
    id: "fruits",
    name: "Fruits",
    icon: "🍎",
    image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400",
    subcategories: ["Fresh Fruits", "Exotic Fruits", "Seasonal Fruits"]
  },
  {
    id: "non-veg",
    name: "Non Vegetables",
    icon: "🍗",
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400",
    subcategories: ["Chicken", "Mutton", "Fish", "Eggs"]
  },
  {
    id: "grocery",
    name: "Grocery Essentials",
    icon: "🛒",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400",
    subcategories: ["Oils", "Spices", "Salt", "Sugar", "Flour"]
  }
];

export const products: Product[] = [
  // Rice
  {
    id: "r1",
    name: "Organic Brown Rice",
    category: "rice",
    subcategory: "Brown Rice",
    price: 189,
    originalPrice: 220,
    unit: "1 kg",
    image: "/images/brown-rice.png",
    inStock: true,
    rating: 4.5,
    reviews: 128,
    brand: "Nature's Best",
    description: "Premium quality organic brown rice, rich in fiber and essential nutrients. Perfect for health-conscious meals.",
    variants: [
      { id: "r1-1kg", weight: "1 kg", price: 189, originalPrice: 220, inStock: true },
      { id: "r1-5kg", weight: "5 kg", price: 899, originalPrice: 1050, inStock: true }
    ]
  },
  {
    id: "r2",
    name: "Premium White Rice",
    category: "rice",
    subcategory: "White Rice",
    price: 85,
    unit: "1 kg",
    image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=300",
    inStock: true,
    rating: 4.3,
    reviews: 95,
    brand: "India Gate",
    description: "High-quality polished white rice, ideal for daily consumption and special dishes.",
    variants: [
      { id: "r2-1kg", weight: "1 kg", price: 85, inStock: true },
      { id: "r2-5kg", weight: "5 kg", price: 410, inStock: true },
      { id: "r2-10kg", weight: "10 kg", price: 800, inStock: true }
    ]
  },
  {
    id: "r3",
    name: "Royal Basmati Rice",
    category: "rice",
    subcategory: "Basmati",
    price: 245,
    originalPrice: 280,
    unit: "1 kg",
    image: "/images/basmati-rice.png",
    inStock: true,
    rating: 4.8,
    reviews: 256,
    brand: "Daawat",
    description: "Extra long grain basmati rice with an authentic aroma. Aged to perfection for the best biryanis.",
    variants: [
      { id: "r3-1kg", weight: "1 kg", price: 245, originalPrice: 280, inStock: true },
      { id: "r3-5kg", weight: "5 kg", price: 1150, originalPrice: 1350, inStock: true }
    ]
  },

  { id: "r5", name: "Golden Parboiled Rice", category: "rice", subcategory: "Parboiled Rice", price: 95, unit: "1 kg", image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=300", inStock: false, rating: 4.4, reviews: 89, brand: "Ponni", description: "Healthy parboiled rice, easy to digest and rich in minerals." },

  // Pulses
  {
    id: "p1",
    name: "Premium Toor Dal",
    category: "pulses",
    subcategory: "Toor Dal",
    price: 165,
    originalPrice: 185,
    unit: "1 kg",
    image: "/images/toor-dal.png",
    inStock: true,
    rating: 4.6,
    reviews: 178,
    brand: "Tata Sampann",
    description: "Unpolished Toor Dal with maximum protein and natural taste.",
    variants: [
      { id: "p1-500g", weight: "500 g", price: 85, inStock: true },
      { id: "p1-1kg", weight: "1 kg", price: 165, originalPrice: 185, inStock: true }
    ]
  },
  { id: "p2", name: "Yellow Moong Dal", category: "pulses", subcategory: "Moong Dal", price: 145, unit: "1 kg", image: "/images/moong-dal.png", inStock: true, rating: 4.5, reviews: 134, brand: "Tata Sampann", description: "Split yellow moong dal, easy to cook and digest." },
  { id: "p3", name: "Desi Chana Dal", category: "pulses", subcategory: "Chana Dal", price: 125, unit: "1 kg", image: "/images/chana-dal.png", inStock: true, rating: 4.4, reviews: 98, brand: "Organic Tattva", description: "Farm fresh chana dal perfect for curries and snacks." },
  { id: "p4", name: "Black Urad Dal", category: "pulses", subcategory: "Urad Dal", price: 175, originalPrice: 195, unit: "1 kg", image: "/images/black-urad-dal.png", inStock: true, rating: 4.7, reviews: 145, brand: "Organic Tattva", description: "Whole black urad dal, ideal for Dal Makhani." },
  { id: "p5", name: "Red Masoor Dal", category: "pulses", subcategory: "Masoor Dal", price: 135, unit: "1 kg", image: "/images/masoor-dal.png", inStock: true, rating: 4.3, reviews: 112, brand: "Rajdhani", description: "Quick cooking red lentils, high in protein." },

  // Dry Fruits & Nuts
  { id: "d1", name: "California Almonds", category: "dry-fruits", subcategory: "Almonds", price: 599, originalPrice: 699, unit: "500 g", image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=300", inStock: true, rating: 4.9, reviews: 312, brand: "Happilo", description: "Premium California almonds, crunchy and nutritious." },
  { id: "d2", name: "Whole Cashews W320", category: "dry-fruits", subcategory: "Cashews", price: 749, unit: "500 g", image: "/images/cashews.png", inStock: true, rating: 4.8, reviews: 267, brand: "Happilo", description: "Whole white cashews, standard W320 grade." },
  { id: "d3", name: "Golden Raisins", category: "dry-fruits", subcategory: "Raisins", price: 189, unit: "250 g", image: "/images/raisins.png", inStock: true, rating: 4.5, reviews: 156, brand: "Nutraj", description: "Sweet and tangy golden raisins." },
  { id: "d4", name: "Chilean Walnuts", category: "dry-fruits", subcategory: "Walnuts", price: 549, originalPrice: 650, unit: "500 g", image: "/images/walnuts.png", inStock: true, rating: 4.7, reviews: 198, brand: "Nutraj", description: "Premium Chilean walnuts, rich in Omega-3." },


  // Vegetables
  { id: "v1", name: "Fresh Spinach", category: "vegetables", subcategory: "Leafy Vegetables", price: 35, unit: "500 g", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300", inStock: true, rating: 4.4, reviews: 89, brand: "Farm Fresh", description: "Freshly harvested green spinach bunches." },
  { id: "v2", name: "Organic Carrots", category: "vegetables", subcategory: "Root Vegetables", price: 45, unit: "500 g", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300", inStock: true, rating: 4.5, reviews: 102, brand: "Organic Farm", description: "Sweet and crunchy organic carrots." },
  { id: "v3", name: "Fresh Potatoes", category: "vegetables", subcategory: "Root Vegetables", price: 40, unit: "1 kg", image: "https://images.unsplash.com/photo-1518977676601-b53f82ber5f8d?w=300", inStock: true, rating: 4.3, reviews: 156, brand: "Local Farm", description: "New harvest potatoes, good for all cooking types." },
  { id: "v4", name: "Green Capsicum", category: "vegetables", subcategory: "Seasonal Vegetables", price: 55, unit: "500 g", image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=300", inStock: true, rating: 4.2, reviews: 78, brand: "Farm Fresh", description: "Crisp green capsicum." },
  { id: "v5", name: "Fresh Tomatoes", category: "vegetables", subcategory: "Seasonal Vegetables", price: 35, unit: "500 g", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300", inStock: true, rating: 4.6, reviews: 234, brand: "Farm Fresh", description: "Ripe red tomatoes, locally sourced." },

  // Fruits
  { id: "f1", name: "Fresh Apples", category: "fruits", subcategory: "Fresh Fruits", price: 120, unit: "1 kg", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300", inStock: true, rating: 4.7, reviews: 150, brand: "Washington", description: "Crisp and sweet red apples." },
  { id: "f5", name: "Fresh Banana", category: "fruits", subcategory: "Fresh Fruits", price: 60, unit: "1 kg", image: "/images/fresh-banana.png", inStock: true, rating: 4.5, reviews: 210, brand: "Local Farm", description: "Fresh and healthy bananas." },
  { id: "f6", name: "Watermelon", category: "fruits", subcategory: "Seasonal Fruits", price: 90, unit: "1 pc", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=300", inStock: true, rating: 4.6, reviews: 180, brand: "Local Farm", description: "Sweet and juicy watermelon." },


  // Non Vegetables
  { id: "n1", name: "Fresh Chicken Breast", category: "non-veg", subcategory: "Chicken", price: 320, unit: "500 g", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300", inStock: true, rating: 4.7, reviews: 289, brand: "Licious", description: "Boneless chicken breast, antibiotic free." },

  { id: "n3", name: "Fresh Rohu Fish", category: "non-veg", subcategory: "Fish", price: 280, unit: "500 g", image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=300", inStock: true, rating: 4.5, reviews: 167, brand: "FreshToHome", description: "Freshwater Rohu fish steaks." },
  { id: "n4", name: "Farm Fresh Eggs", category: "non-veg", subcategory: "Eggs", price: 85, unit: "12 pcs", image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300", inStock: true, rating: 4.6, reviews: 345, brand: "Eggy", description: "White farm fresh eggs." },

  // Grocery Essentials
  { id: "g1", name: "Cold Pressed Mustard Oil", category: "grocery", subcategory: "Oils", price: 185, unit: "1 L", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300", inStock: true, rating: 4.5, reviews: 234, brand: "Fortune", description: "Pure kachi ghani mustard oil." },


  { id: "g4", name: "Organic Sugar", category: "grocery", subcategory: "Sugar", price: 55, unit: "1 kg", image: "/images/sugar.png", inStock: true, rating: 4.3, reviews: 312, brand: "Organic Tattva", description: "Certified organic sugar crystals." },
  { id: "g5", name: "Whole Wheat Flour", category: "grocery", subcategory: "Flour", price: 65, originalPrice: 75, unit: "1 kg", image: "/images/flour.png", inStock: true, rating: 4.6, reviews: 278, brand: "Aashirvaad", description: "Whole wheat atta with 0% maida." },
];
