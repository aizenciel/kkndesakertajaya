import SectionContainer from "@/components/layout/SectionContainer";
import { umkmList } from "@/data/umkm";
import { MapPin, Phone } from "lucide-react";

export default function UmkmPage() {
    return (
        <div className="py-16 md:py-24 bg-gray-50 min-h-screen">
            <SectionContainer>
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">UMKM Desa</h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Daftar usaha mikro, kecil, dan menengah yang dikelola oleh warga Desa Kertajaya. Mari dukung produk lokal!
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {umkmList.map((item) => (
                        <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-100">
                            <div className="h-56 bg-gray-200 w-full flex items-center justify-center text-gray-400">
                                <span>Foto Produk</span>
                            </div>
                            <div className="p-6">
                                <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold mb-3">
                                    {item.type}
                                </span>
                                <h2 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h2>
                                <p className="text-sm text-gray-500 mb-1">Pemilik: {item.owner}</p>
                                <p className="text-gray-600 mb-6">{item.description}</p>

                                <div className="space-y-3 pt-6 border-t border-gray-100">
                                    <div className="flex items-start text-sm text-gray-500">
                                        <MapPin className="h-4 w-4 mr-2 mt-0.5" />
                                        <span>{item.address}</span>
                                    </div>
                                    <div className="flex items-center text-sm text-gray-500">
                                        <Phone className="h-4 w-4 mr-2" />
                                        <span>{item.phone}</span>
                                    </div>
                                </div>

                                <div className="mt-6 flex gap-3">
                                    <a
                                        href={`https://wa.me/${item.phone}`}
                                        target="_blank"
                                        className="flex-1 bg-green-600 text-white text-center py-2.5 rounded-lg text-sm font-semibold hover:bg-green-700 transition"
                                    >
                                        WhatsApp
                                    </a>
                                    <a
                                        href={item.mapsUrl}
                                        target="_blank"
                                        className="flex-1 bg-white border border-gray-200 text-gray-700 text-center py-2.5 rounded-lg text-sm font-semibold hover:bg-gray-50 transition"
                                    >
                                        Lokasi
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </SectionContainer>
        </div>
    );
}
