import Link from "next/link";
import SectionContainer from "./SectionContainer";
import { villageInfo } from "@/data/village";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-gray-100 bg-gray-50 pt-16 pb-8">
            <SectionContainer>
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Desa Kertajaya</h3>
                        <p className="text-sm text-gray-500 leading-relaxed mb-4">
                            {villageInfo.description}
                        </p>
                        <p className="text-sm font-medium text-primary">
                            {villageInfo.district}, {villageInfo.regency}
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Jelajahi</h4>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li><Link href="/#profil" className="hover:text-primary">Profil Desa</Link></li>
                            <li><Link href="/#aparatur" className="hover:text-primary">Pemerintahan</Link></li>
                            <li><Link href="/#potensi" className="hover:text-primary">Potensi Desa</Link></li>
                            <li><Link href="/#umkm" className="hover:text-primary">UMKM Warga</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Layanan</h4>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li><Link href="#" className="hover:text-primary">Pengurusan KTP</Link></li>
                            <li><Link href="#" className="hover:text-primary">Surat Pengantar</Link></li>
                            <li><Link href="#" className="hover:text-primary">Akta Kelahiran</Link></li>
                            <li><Link href="#" className="hover:text-primary">Laporan Warga</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Kontak</h4>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li>{villageInfo.contact.address}</li>
                            <li>{villageInfo.contact.phone}</li>
                            <li>{villageInfo.contact.email}</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-16 border-t border-gray-200 pt-8 text-center">
                    <p className="text-xs text-gray-400">
                        &copy; {currentYear} Desa Kertajaya. All rights reserved.
                    </p>
                    <p className="text-xs text-primary mt-2 font-medium">
                        Dikembangkan oleh Mahasiswa KKN Desa Kertajaya 2025/2026
                    </p>
                </div>
            </SectionContainer>
        </footer>
    );
}
