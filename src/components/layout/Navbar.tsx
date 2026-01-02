"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, MapPin } from "lucide-react";
import SectionContainer from "./SectionContainer";

const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Profil", href: "/#profil" },
    { name: "Potensi", href: "/#potensi" },
    { name: "UMKM", href: "/#umkm" },
    { name: "Fasilitas", href: "/#fasilitas" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
            <SectionContainer>
                <div className="flex h-16 items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="bg-primary/10 p-2 rounded-lg">
                            <MapPin className="h-6 w-6 text-primary" />
                        </div>
                        <span className="text-xl font-bold text-gray-900">
                            Desa <span className="text-primary">Kertajaya</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-gray-600 transition-colors hover:text-primary"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="/#kontak"
                            className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-green-700 transition"
                        >
                            Kontak
                        </Link>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-gray-600 hover:text-primary"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </SectionContainer>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="border-t border-gray-100 bg-white md:hidden animate-in slide-in-from-top-2">
                    <div className="space-y-1 px-4 py-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="block rounded-md px-3 py-2 text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-primary"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="/#kontak"
                            className="block rounded-md px-3 py-2 text-base font-medium text-primary hover:bg-gray-50"
                            onClick={() => setIsOpen(false)}
                        >
                            Hubungi Kami
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
