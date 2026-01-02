import SectionContainer from "@/components/layout/SectionContainer";
import { facilities } from "@/data/facilities";
import { schools } from "@/data/education";
import { Building2, GraduationCap, MapPin } from "lucide-react";

export default function FasilitasPage() {
    return (
        <div className="py-16 md:py-24 bg-white">
            <SectionContainer>
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">Fasilitas & Pendidikan</h1>
                    <p className="text-lg text-gray-600">
                        Sarana publik dan institusi pendidikan di Desa Kertajaya.
                    </p>
                </div>

                <div className="mb-20">
                    <div className="flex items-center gap-3 mb-8 border-b pb-4">
                        <Building2 className="w-6 h-6 text-primary" />
                        <h2 className="text-2xl font-bold text-gray-900">Fasilitas Umum</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {facilities.map((item) => (
                            <div key={item.id} className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                                <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                                <p className="text-sm text-gray-500 mb-4">{item.category} &bull; {item.address}</p>
                                <a
                                    href={item.mapsUrl}
                                    target="_blank"
                                    className="text-sm font-medium text-primary hover:underline flex items-center"
                                >
                                    <MapPin className="h-4 w-4 mr-1" /> Lihat di Peta
                                </a>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="flex items-center gap-3 mb-8 border-b pb-4">
                        <GraduationCap className="w-6 h-6 text-primary" />
                        <h2 className="text-2xl font-bold text-gray-900">Pendidikan</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {schools.map((item) => (
                            <div key={item.id} className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm">
                                <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                                <p className="text-sm font-medium text-green-700 mb-3">{item.level}</p>

                                <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
                                    <div>
                                        <span className="block text-xs text-gray-400">Siswa</span>
                                        {item.students}
                                    </div>
                                    <div>
                                        <span className="block text-xs text-gray-400">Guru</span>
                                        {item.teachers}
                                    </div>
                                </div>

                                <a
                                    href={item.mapsUrl}
                                    target="_blank"
                                    className="text-sm font-medium text-primary hover:underline flex items-center"
                                >
                                    <MapPin className="h-4 w-4 mr-1" /> {item.address}
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </SectionContainer>
        </div>
    );
}
