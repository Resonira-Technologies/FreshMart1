import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const fmcgCategories = [
  {
    title: "Staples & Grains",
    icon: "🌾",
    items: [
      "Rice (Basmati, Sona Masuri, Brown, Idli Rice)",
      "Wheat & Atta",
      "Rava / Sooji",
      "Millets (Ragi, Jowar, Bajra)",
      "Maida",
    ],
  },
  {
    title: "Pulses",
    icon: "🌱",
    items: [
      "Toor Dal",
      "Moong Dal",
      "Masoor Dal",
      "Chana Dal",
      "Urad Dal",
      "Rajma & Chickpeas",
    ],
  },
  {
    title: "Vegetables",
    icon: "🥬",
    items: [
      "Leafy Vegetables (Spinach, Methi)",
      "Root Vegetables (Potato, Carrot)",
      "Seasonal Vegetables (Tomato, Okra)",
      "Onions & Garlic",
      "Gourds & Beans",
    ],
  },
  {
    title: "Fruits",
    icon: "🍎",
    items: [
      "Fresh Fruits (Apple, Banana)",
      "Citrus Fruits (Orange, Lemon)",
      "Seasonal Fruits (Mango, Grapes)",
      "Melons & Berries",
      "Exotic Fruits",
    ],
  },
  {
    title: "Non Vegetables",
    icon: "🍗",
    items: [
      "Chicken (Curry Cut, Boneless)",
      "Mutton & Lamb",
      "Fish & Seafood",
      "Eggs (White, Brown)",
      "Frozen Non-Veg",
    ],
  },
  {
    title: "Spices & Masalas",
    icon: "🧂",
    items: [
      "Turmeric powder",
      "Chilli powder",
      "Coriander powder",
      "Garam masala",
      "Whole spices (Cloves, Cardamom, Pepper)",
    ],
  },
  {
    title: "Oils & Ghee",
    icon: "🛢️",
    items: ["Sunflower oil", "Groundnut oil", "Mustard oil", "Coconut oil", "Ghee"],
  },
  {
    title: "Sugar, Salt & Sweeteners",
    icon: "🍬",
    items: ["White sugar", "Jaggery", "Rock salt", "Iodized salt", "Honey"],
  },
  {
    title: "Dairy & Bakery",
    icon: "🥛",
    items: ["Milk", "Curd", "Butter", "Paneer", "Bread", "Eggs"],
  },
  {
    title: "Packaged Foods",
    icon: "🍝",
    items: [
      "Noodles & pasta",
      "Breakfast cereals",
      "Ready-to-eat foods",
      "Snacks & chips",
      "Biscuits",
    ],
  },
  {
    title: "Sauces, Pickles & Spreads",
    icon: "🥫",
    items: ["Ketchup", "Mayonnaise", "Soy sauce", "Pickles", "Jam & peanut butter"],
  },
  {
    title: "Beverages",
    icon: "🥤",
    items: ["Tea & coffee", "Health drinks", "Soft drinks", "Fruit juices"],
  },
];

export const FmcgCategories = () => {
  return (
    <section className="py-12 bg-gray-50/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            FMCG Grocery Categories
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our wide range of fresh and high-quality grocery essentials
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fmcgCategories.map((category, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-shadow duration-300 border-none shadow-sm"
            >
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="text-4xl">{category.icon}</div>
                <CardTitle className="text-xl text-primary">
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="text-gray-600 flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
