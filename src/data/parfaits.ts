// TODO: Owner to update flavours, descriptions, prices, and tags as needed.
// Currently confirmed real: Strawberry Dream. Regular size = ₦4,500.
export type Parfait = {
  id: string;
  name: string;
  description: string;
  price: number;
  tag?: string;
  image: string;
};

export const parfaits: Parfait[] = [
  {
    id: "strawberry-dream",
    name: "Strawberry Dream",
    description:
      "Greek yoghurt, fresh strawberries, honey granola, honey drizzle.",
    price: 4500,
    tag: "Fan Favourite",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "mango-sunshine",
    name: "Mango Sunshine",
    description:
      "Creamy base, ripe mango chunks, toasted coconut, mango coulis.",
    price: 4500,
    tag: "New Flavour",
    image:
      "https://images.unsplash.com/photo-1626078299034-94abe173c1c2?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "chocolate-bliss",
    name: "Chocolate Bliss",
    description:
      "Rich chocolate cream, crushed Oreos, cocoa granola, chocolate drizzle.",
    price: 4500,
    tag: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "mixed-berry-luxe",
    name: "Mixed Berry Luxe",
    description:
      "Vanilla cream, blueberries, raspberries, oat crumble, berry compote.",
    price: 4500,
    image:
      "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=900&q=80",
  },
];

export const formatNaira = (n: number) =>
  `₦${n.toLocaleString("en-NG")}`;
