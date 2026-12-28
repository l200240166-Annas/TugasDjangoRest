
import Link from "next/link";
import { GraduationCap, MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-green-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <GraduationCap size={30} />
            <h2 className="text-xl font-bold">Sekolah Kita</h2>
          </div>
          <p className="text-sm leading-7 text-green-100">
            Membentuk generasi ulil albab, berakhlak mulia, kreatif dan mandiri
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Navigasi</h3>
          <div className="grid grid-cols-2 gap-3 text-sm text-green-100">
            <Link href="/profil">Profil</Link>
            <Link href="/guru">Guru</Link>
            <Link href="/fasilitas">Fasilitas</Link>
            <Link href="/berita">Berita</Link>
            <Link href="/kontak">Kontak</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-semibold">Hubungi Kami</h3>
          <div className="space-y-3 text-sm text-green-100">
            <p className="flex gap-2"><MapPin size={18} />Kompleks Masjid Sabilul Huda RT 03/RW 05, Gedongan, Colomadu Karanganyar, Jawa Tengah Indonesia.</p>
            <p className="flex gap-2"><Mail size={18} /> mpugedongan@gmail.com</p>
            <p className="flex gap-2"><Phone size={18} /> 081259933113</p>
          </div>
        </div>
      </div>

      <div className="border-t border-green-800 px-6 py-5 text-center text-xs text-green-200">
        © {new Date().getFullYear()} Sekolah Kita. All rights reserved.
      </div>
    </footer>
  );
}
