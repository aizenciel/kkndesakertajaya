import Link from "next/link";
import SectionContainer from "@/components/layout/SectionContainer";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <div className="relative overflow-hidden bg-primary/5 py-16 md:py-24 lg:py-32">
            {/* Background Pattern optional */}
            <div className="absolute inset-x-0 top-0 -z-10 transform-gpu overflow-hidden blur-3xl opacity-20" aria-hidden="true">
                <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-primary to-accent sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)" }}></div>
            </div>

            <SectionContainer>
                <div className="mx-auto max-w-3xl text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl mb-6">
                        Selamat Datang di <span className="text-primary">Desa Kertajaya</span>
                    </h1>
                    <p className="text-lg leading-8 text-gray-600 mb-10">
                        Menuju desa yang maju, mandiri, dan transparan. Temukan informasi lengkap mengenai profil, potensi, dan layanan publik Desa Kertajaya secara mudah dan cepat.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/#profil"
                            className="rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all w-full sm:w-auto"
                        >
                            Jelajahi Profil
                        </Link>
                        <Link
                            href="/#umkm"
                            className="flex items-center gap-2 rounded-full border border-gray-300 bg-white px-8 py-3.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-primary transition-all w-full sm:w-auto justify-center"
                        >
                            Lihat UMKM <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </SectionContainer>
        </div>
    );
}
