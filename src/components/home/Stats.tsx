import SectionContainer from "@/components/layout/SectionContainer";
import { villageInfo } from "@/data/village";
import { Users, Home, Map } from "lucide-react";

const stats = [
    { id: 1, name: "Penduduk", value: villageInfo.stats.population.toLocaleString(), icon: Users },
    { id: 2, name: "Kepala Keluarga", value: villageInfo.stats.families.toLocaleString(), icon: Home },
    { id: 3, name: "Luas Wilayah", value: villageInfo.stats.area, icon: Map },
];

export default function Stats() {
    return (
        <div className="py-12 bg-white border-b border-gray-100">
            <SectionContainer>
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
                    {stats.map((stat) => (
                        <div key={stat.id} className="flex flex-col items-center justify-center p-6 bg-green-50 rounded-2xl border border-green-100">
                            <div className="p-3 bg-white rounded-full shadow-sm mb-4">
                                <stat.icon className="h-6 w-6 text-primary" />
                            </div>
                            <dd className="order-1 text-3xl font-bold tracking-tight text-primary">
                                {stat.value}
                            </dd>
                            <dt className="order-2 text-sm font-medium text-gray-600 mt-1">
                                {stat.name}
                            </dt>
                        </div>
                    ))}
                </div>
            </SectionContainer>
        </div>
    );
}
