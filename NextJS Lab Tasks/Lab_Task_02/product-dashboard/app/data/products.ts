import type { Product } from "../types/product";

export const products: Product[] = [
    {
        id: 1,
        name: "Mouse",
        description: "Wireless Mouse",
        price: 800,
        stock: 10,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-01",
        updatedAt: "2026-12-01"
    },
    {
        id: 2,
        name: "Keyboard",
        description: "Mechanical Keyboard",
        price: 2500,
        stock: 15,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-02",
        updatedAt: "2026-12-02"
    },
    {
        id: 3,
        name: "Chair",
        description: "Office Chair",
        price: 5000,
        stock: 5,
        category: "Furniture",
        isActive: true,
        createdAt: "2026-12-03",
        updatedAt: "2026-12-03"
    },
    {
        id: 4,
        name: "Table",
        description: "Wooden Table",
        price: 7000,
        stock: 0,
        category: "Furniture",
        isActive: false,
        createdAt: "2026-12-04",
        updatedAt: "2026-12-04"
    },
    {
        id: 5,
        name: "Notebook",
        description: null,
        price: 150,
        stock: 20,
        category: "Stationery",
        isActive: true,
        createdAt: "2026-12-05",
        updatedAt: "2026-12-05"
    },
    {
        id: 6,
        name: "Pen",
        description: "Black Ball Pen",
        price: 20,
        stock: 50,
        category: "Stationery",
        isActive: true,
        createdAt: "2026-12-06",
        updatedAt: "2026-12-06"
    }
];