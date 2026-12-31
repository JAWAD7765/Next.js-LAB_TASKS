import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/custom_components/Navbar";

export const metadata: Metadata = {
    title: "Product Inventory",
    description: "Product Inventory Dashboard"
};

export default function RootLayout(
    { children }: { children: React.ReactNode }
) {
    return (
        <html lang="en">
            <body>

                <Navbar />

                <main>
                    {children}
                </main>

            </body>
        </html>
    );
}