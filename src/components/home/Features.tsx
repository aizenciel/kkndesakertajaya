import SectionContainer from "@/components/layout/SectionContainer";
import { villageInfo } from "@/data/village";
import { Mountain, Wheat, Store } from "lucide-react";

// Helper to map icon string to component
const IconMap: Record<string, any> = {
    Mountain: Mountain,
    Wheat: Wheat,
    Store: Store,
};

export default function Features() {
    return (
        <div id="potensi" className="py-24 bg-white">
            <SectionContainer>
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Potensi Unggulan Desa
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Sektor utama yang menjadi penopang perekonomian warga Desa Kertajaya.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
                    {villageInfo.sectors.map((sector) => {
                        const Icon = IconMap[sector.icon] || Store;
                        return (
                            <div key={sector.name} className="group relative flex flex-col items-start p-8 bg-white border border-gray-200 rounded-2xl hover:shadow-lg hover:border-primary/50 transition-all duration-300">
                                <div className="mb-6 rounded-lg bg-primary/10 p-3 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                    <Icon className="h-6 w-6 text-primary group-hover:text-white" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                                    {sector.name}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {sector.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </SectionContainer>
        </div>
    );
}
