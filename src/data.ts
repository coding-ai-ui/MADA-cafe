import catalog from "./catalog.json";
export type Localized = { en: string; ar: string };
export type Category = "all" | "coffee" | "chocolate" | "bakery" | "matcha";
export type Product = {
  id: string;
  name: Localized;
  description: Localized;
  category: Category;
  price: number;
  image: number;
  tag?: Localized;
  ingredients: Localized;
  allergens: Localized;
};
const l = (en: string, ar: string): Localized => ({ en, ar });
export const categories: { id: Category; name: Localized; image: number }[] = [
  {
    id: "all",
    name: l("All the good things", "كل الخيارات اللذيذة"),
    image: 0,
  },
  { id: "coffee", name: l("Signature coffee", "قهوتنا المميزة"), image: 1 },
  {
    id: "chocolate",
    name: l("Belgian chocolate", "الشوكولاتة البلجيكية"),
    image: 3,
  },
  { id: "bakery", name: l("Freshly baked", "مخبوزات طازجة"), image: 4 },
  { id: "matcha", name: l("Matcha moments", "لحظات الماتشا"), image: 2 },
];
export const products: Product[] = catalog as Product[];
export const findProduct = (id: string) => products.find((p) => p.id === id);
export const isDrink = (p: Product) =>
  p.category === "coffee" || p.category === "matcha";
export const milkOptions = [
  l("Whole milk", "حليب كامل الدسم"),
  l("Oat milk", "حليب الشوفان"),
  l("Almond milk", "حليب اللوز"),
];
export const sizeOptions = [l("Regular", "عادي"), l("Large", "كبير")];
export const sweetnessOptions = [
  l("Classic", "عادي"),
  l("Less sweet", "حلاوة أقل"),
  l("No added sugar", "بدون سكر إضافي"),
];
