import type { Product } from "@/types/product";

export const products: Product[] = [
    {
        id: 1,
        name: "Phone",
        description: "128 GB Storage",
        price: 999,
        stock: 12,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-01",
        updatedAt: "2026-12-01"
    },
    {
        id: 2,
        name: "Mouse",
        description: "Wireless Mouse",
        price: 15,
        stock: 8,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-01",
        updatedAt: "2026-12-01"
    },
    {
        id: 3,
        name: "Chair",
        description: null,
        price: 70,
        stock: 0,
        category: "Home Office",
        isActive: false,
        createdAt: "2026-12-01",
        updatedAt: "2026-12-01"
    },
    {
        id: 4,
        name: "Desk",
        description: "Wooden Desk",
        price: 90,
        stock: 10,
        category: "Home Office",
        isActive: true,
        createdAt: "2026-12-01",
        updatedAt: "2026-12-01"
    },
    {
        id: 5,
        name: "Pen",
        description: "Blue Ink",
        price: 2,
        stock: 50,
        category: "Stationery",
        isActive: true,
        createdAt: "2026-12-01",
        updatedAt: "2026-12-01"
    },
    {
        id: 6,
        name: "Notebook",
        description: "80 Pages",
        price: 5,
        stock: 20,
        category: "Stationery",
        isActive: true,
        createdAt: "2026-12-01",
        updatedAt: "2026-12-01"
    }
];