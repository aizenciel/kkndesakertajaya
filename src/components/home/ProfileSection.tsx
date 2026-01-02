import SectionContainer from "@/components/layout/SectionContainer";
import MapEmbed from "@/components/ui/MapEmbed";
import { villageInfo } from "@/data/village";
import Link from "next/link";

export default function ProfileSection() {
    return (
        <div id="profil" className="py-24 bg-white overflow-hidden">
            <SectionContainer>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-6">
                            Mengenal Desa Kertajaya
                        </h2>
                        <div className="prose prose-lg text-gray-600 mb-8">
                            <p className="mb-4">{villageInfo.description}</p>
                            <p>{villageInfo.history}</p>
                        </div>

                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-8 mb-8 border-t border-gray-100 pt-8">
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Provinsi</dt>
                                <dd className="mt-1 text-lg font-semibold text-gray-900">{villageInfo.province}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Kabupaten</dt>
                                <dd className="mt-1 text-lg font-semibold text-gray-900">{villageInfo.regency}</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-medium text-gray-500">Kecamatan</dt>
                                <dd className="mt-1 text-lg font-semibold text-gray-900">{villageInfo.district}</dd>
                            </div>
                        </dl>

                        <Link href="/profil" className="text-primary font-semibold hover:underline">
                            Lihat Profil Lengkap &rarr;
                        </Link>
                    </div>

                    <div className="relative h-[400px] lg:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                        <MapEmbed className="h-full w-full" />
                        <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur p-4 rounded-xl shadow-lg">
                            <p className="text-sm font-medium text-gray-900 mb-1">Kantor Desa Kertajaya</p>
                            <p className="text-xs text-gray-500">{villageInfo.contact.address}</p>
                        </div>
                    </div>
                </div>
            </SectionContainer>
        </div>
    );
}
