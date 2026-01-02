import SectionContainer from "@/components/layout/SectionContainer";
import MapEmbed from "@/components/ui/MapEmbed";
import { villageInfo } from "@/data/village";
import { Mail, Phone, MapPin } from "lucide-react";

export default function KontakPage() {
    return (
        <div className="py-16 md:py-24 bg-gray-50">
            <SectionContainer>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-8">Hubungi Kami</h1>
                        <p className="text-lg text-gray-600 mb-12">
                            Pemerintah Desa Kertajaya selalu terbuka untuk menerima aspirasi, pertanyaan, dan kunjungan Anda.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="bg-white p-3 rounded-lg shadow-sm text-primary">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 text-lg">Alamat Kantor</h3>
                                    <p className="text-gray-600 mt-1 max-w-xs">{villageInfo.contact.address}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-white p-3 rounded-lg shadow-sm text-primary">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 text-lg">Telepon & WhatsApp</h3>
                                    <p className="text-gray-600 mt-1">{villageInfo.contact.phone}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-white p-3 rounded-lg shadow-sm text-primary">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 text-lg">Email Resmi</h3>
                                    <p className="text-gray-600 mt-1">{villageInfo.contact.email}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="h-[400px] lg:h-[600px] w-full bg-white p-2 rounded-3xl shadow-xl">
                        <div className="h-full w-full rounded-2xl overflow-hidden relative">
                            <MapEmbed title="Lokasi Kantor Desa" />
                        </div>
                    </div>
                </div>
            </SectionContainer>
        </div>
    );
}
