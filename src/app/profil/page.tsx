import SectionContainer from "@/components/layout/SectionContainer";
import MapEmbed from "@/components/ui/MapEmbed";
import { villageInfo } from "@/data/village";

export default function ProfilPage() {
    return (
        <div className="py-16 md:py-24">
            <SectionContainer>
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-8 text-center">Profil Desa</h1>

                    <div className="prose prose-lg prose-green mx-auto mb-16">
                        <p className="lead text-xl text-gray-600 mb-8 text-center">{villageInfo.description}</p>

                        <h3>Sejarah Desa</h3>
                        <p>{villageInfo.history}</p>

                        <h3>Geografis & Batas Wilayah</h3>
                        <p>Desa {villageInfo.name} terletak di {villageInfo.district}, {villageInfo.regency}, {villageInfo.province}. Wilayah ini memiliki luas {villageInfo.stats.area}.</p>
                        <ul>
                            <li><strong>Utara:</strong> {villageInfo.boundaries.north}</li>
                            <li><strong>Selatan:</strong> {villageInfo.boundaries.south}</li>
                            <li><strong>Timur:</strong> {villageInfo.boundaries.east}</li>
                            <li><strong>Barat:</strong> {villageInfo.boundaries.west}</li>
                        </ul>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-3xl border border-gray-100 shadow-lg">
                        <div className="h-[400px] w-full rounded-2xl overflow-hidden">
                            <MapEmbed title="Peta Wilayah Desa" />
                        </div>
                    </div>
                </div>
            </SectionContainer>
        </div>
    );
}
