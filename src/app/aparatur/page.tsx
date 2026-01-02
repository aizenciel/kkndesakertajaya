import SectionContainer from "@/components/layout/SectionContainer";
import { officials } from "@/data/government";
import { UserCircle } from "lucide-react";

export default function AparaturPage() {
    return (
        <div className="py-16 md:py-24 bg-white">
            <SectionContainer>
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-4">Pemerintahan Desa</h1>
                    <p className="text-lg text-gray-600">
                        Struktur organisasi dan aparatur desa yang siap melayani masyarakat.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {officials.map((person) => (
                        <div key={person.id} className="group relative flex flex-col items-center text-center">
                            <div className="relative w-48 h-48 rounded-full overflow-hidden bg-gray-100 mb-6 ring-4 ring-gray-50 group-hover:ring-green-100 transition-all">
                                {/* Placeholder for real image */}
                                <div className="w-full h-full flex items-center justify-center text-gray-300">
                                    <UserCircle className="w-24 h-24" />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">{person.name}</h3>
                            <p className="text-sm font-medium text-primary mt-1">{person.position}</p>
                        </div>
                    ))}
                </div>
            </SectionContainer>
        </div>
    );
}
