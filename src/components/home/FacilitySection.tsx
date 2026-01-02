import SectionContainer from "@/components/layout/SectionContainer";
import { facilities } from "@/data/facilities";
import { MapPin, Building2 } from "lucide-react";

export default function FacilitySection() {
    return (
        <div id="fasilitas" className="py-24 bg-white">
            <SectionContainer>
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Fasilitas Desa
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Sarana dan prasarana publik yang tersedia untuk masyarakat.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {facilities.map((item) => (
                        <div key={item.id} className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-primary/30 transition-colors">
                            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-primary mb-4">
                                <Building2 className="h-5 w-5" />
                            </div>
                            <h3 className="font-semibold text-gray-900 mb-2">{item.name}</h3>
                            <p className="text-xs text-gray-500 uppercase tracking-wide mb-3">{item.category}</p>
                            <a
                                href={item.mapsUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center text-sm text-primary hover:underline"
                            >
                                <MapPin className="h-3 w-3 mr-1" /> Google Maps
                            </a>
                        </div>
                    ))}
                </div>
            </SectionContainer>
        </div>
    );
}
