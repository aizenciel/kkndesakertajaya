import Link from "next/link";
import SectionContainer from "@/components/layout/SectionContainer";
import { umkmList } from "@/data/umkm";
import { MapPin } from "lucide-react";

export default function UmkmSection() {
    return (
        <div id="umkm" className="py-24 bg-gray-50">
            <SectionContainer>
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                            UMKM Warga
                        </h2>
                        <p className="mt-4 text-lg text-gray-600">
                            Dukung ekonomi lokal dengan membeli produk asli buatan warga.
                        </p>
                    </div>
                    <Link href="/umkm" className="hidden md:inline-flex items-center text-primary font-semibold hover:underline">
                        Lihat Semua UMKM &rarr;
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {umkmList.slice(0, 3).map((item) => (
                        <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            {/* Image placeholder if needed */}
                            <div className="h-48 bg-gray-200 w-full animate-pulse flex items-center justify-center text-gray-400">
                                <span className="text-sm">Foto Produk UMKM</span>
                            </div>
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                                        {item.type}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h3>
                                <p className="text-sm text-gray-500 mb-4">Oleh {item.owner}</p>
                                <p className="text-gray-600 text-sm mb-6 line-clamp-2">{item.description}</p>

                                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                                    <div className="flex items-center text-gray-500 text-xs">
                                        <MapPin className="h-3 w-3 mr-1" /> {item.address}
                                    </div>
                                    <a
                                        href={`https://wa.me/${item.phone}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm font-semibold text-primary hover:text-green-700"
                                    >
                                        WhatsApp
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <Link href="/umkm" className="text-primary font-semibold hover:underline">
                        Lihat Semua UMKM &rarr;
                    </Link>
                </div>
            </SectionContainer>
        </div>
    );
}
