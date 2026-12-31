import Link from "next/link";

export default function NotFound() {
    return (
        <div style={{ textAlign: "center", padding: "40px" }}>

            <h1>404 - Not Found</h1>

            <p>The requested page or product was not found.</p>

            <Link href="/products" className="back-link">
                Back to Products
            </Link>

        </div>
    );
}