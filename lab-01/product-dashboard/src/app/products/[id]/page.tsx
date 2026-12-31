import { products } from "@/data/products";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function ProductDetails(
    { params }: { params: Promise<{ id: string }> }
) {

    const { id } = await params;

    const product = products.find(
        (p) => p.id === Number(id)
    );

    if (!product) {
        notFound();
    }

    return (
        <div className="details-card">

            <h1>Product Details</h1>

            <p>ID: {product.id}</p>

            <p>Name: {product.name}</p>

            <p>
                Description: {product.description ?? "No description"}
            </p>

            <p>Price: ${product.price}</p>

            <p>Stock: {product.stock}</p>

            <p>Category: {product.category}</p>

            <p>
                Status: {product.isActive ? "Active" : "Inactive"}
            </p>

            <p>Created At: {product.createdAt}</p>

            <p>Updated At: {product.updatedAt}</p>

            <Link href="/products" className="back-link">
                Back to Products
            </Link>

        </div>
    );
}