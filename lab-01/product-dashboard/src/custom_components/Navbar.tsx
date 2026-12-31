"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {

    const pathname = usePathname();

    const links = [
        { name: "Home", href: "/" },
        { name: "Products", href: "/products" },
        { name: "About", href: "/about" },
        { name: "Help", href: "/help" }
    ];

    return (
        <nav className="navbar">

            {links.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    className={
                        pathname === link.href ||
                        pathname.startsWith(link.href + "/")
                            ? "active-link"
                            : ""
                    }
                >
                    {link.name}
                </Link>
            ))}

        </nav>
    );
}