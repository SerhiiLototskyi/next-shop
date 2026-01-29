export type Category = "accessories" | "gadgets";

export type Product = {
    id: string;
    title: string;
    description: string;
    category: Category;
    price: number;
    image: string; // пока просто строка-путь/URL
    rating: number;
};

export const CATEGORIES: { value: Category | "all"; label: string }[] = [
    { value: "all", label: "Все" },
    { value: "accessories", label: "Аксессуары" },
    { value: "gadgets", label: "Гаджеты" },
];

export const PRODUCTS: Product[] = [
    {
        id: "p1",
        title: "Anti-Gravity Pen",
        description: "Крутится на пальце и выглядит как магия.",
        category: "gadgets",
        price: 49.99,
        image: "/images/placeholder.png",
        rating: 4.7,
    },
    {
        id: "p2",
        title: "Steel Water Bottle",
        description: "Термобутылка на каждый день.",
        category: "accessories",
        price: 19.99,
        image: "/images/placeholder.png",
        rating: 4.3,
    },
    {
        id: "p3",
        title: "Desk Lamp LED",
        description: "Мягкий свет, 3 режима.",
        category: "gadgets",
        price: 29.99,
        image: "/images/placeholder.png",
        rating: 4.5,
    },
    {
        id: "p4",
        title: "Minimal Wallet",
        description: "Тонкий кошелёк, удобно носить.",
        category: "accessories",
        price: 24.99,
        image: "/images/placeholder.png",
        rating: 4.4,
    },
];
