
"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { MapPin, Mail, Phone } from "lucide-react";

interface Profil {
  nama_sekolah: string;
  deskripsi: string;
  visi: string;
  misi: string;
  alamat: string;
  email: string;
  telepon: string;
  logo: string | null;
  background_hero: string | null;
}

export default function ProfilPage() {
  const [profil, setProfil] = useState<Profil | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/profil/")
      .then((res) => {
        const data = res.data.results ?? res.data;
        setProfil(data[0] ?? null);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-white">
        <p className="font-medium text-emerald-700">
          Memuat profil sekolah...
        </p>
      </div>
    );
  }

  if (!profil) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-white">
        <p className="font-medium text-gray-600">
          Data profil sekolah belum tersedia.
        </p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* HEADER PROFIL */}
      <section className="bg-emerald-950 px-6 py-20 text-white md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold uppercase tracking-widest text-emerald-300">
            Tentang Kami
          </p>

          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {profil.nama_sekolah}
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-8 text-emerald-50 md:text-lg">
            {profil.deskripsi}
          </p>
        </div>
      </section>

      {/* VISI DAN MISI */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 text-center">
          <p className="font-bold uppercase tracking-widest text-emerald-700">
            Tujuan Pendidikan
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-gray-950">
            Visi dan Misi Sekolah
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition hover:shadow-md">
            <h3 className="mb-5 text-2xl font-bold text-emerald-800">
              Visi
            </h3>

            <p className="text-base leading-8 text-gray-700">
              {profil.visi || "Informasi visi belum tersedia."}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition hover:shadow-md">
            <h3 className="mb-5 text-2xl font-bold text-emerald-800">
              Misi
            </h3>

            <p className="whitespace-pre-line text-base leading-8 text-gray-700">
              {profil.misi || "Informasi misi belum tersedia."}
            </p>
          </div>
        </div>
      </section>

      {/* INFORMASI SEKOLAH */}
      <section className="bg-white px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-widest text-emerald-700">
              Hubungi Kami
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-gray-950">
              Informasi Sekolah
            </h2>

            <p className="mt-3 text-gray-600">
              Informasi alamat dan kontak resmi sekolah.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
              <MapPin className="mb-5 text-emerald-700" size={30} />

              <h3 className="mb-3 text-lg font-bold text-gray-950">
                Alamat
              </h3>

              <p className="text-sm leading-7 text-gray-600">
                {profil.alamat || "Belum tersedia"}
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
              <Mail className="mb-5 text-emerald-700" size={30} />

              <h3 className="mb-3 text-lg font-bold text-gray-950">
                Email
              </h3>

              <p className="break-words text-sm leading-7 text-gray-600">
                {profil.email || "Belum tersedia"}
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
              <Phone className="mb-5 text-emerald-700" size={30} />

              <h3 className="mb-3 text-lg font-bold text-gray-950">
                Telepon
              </h3>

              <p className="text-sm leading-7 text-gray-600">
                {profil.telepon || "Belum tersedia"}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
