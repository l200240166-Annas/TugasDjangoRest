
"use client";

import { useEffect, useState } from "react";
import api, { getMediaUrl } from "@/lib/api";

interface Guru {
  id: number;
  nama: string;
  jabatan: string;
  mata_pelajaran: string;
  deskripsi: string;
  foto: string | null;
}

export default function GuruPage() {
  const [guru, setGuru] = useState<Guru[]>([]);

  useEffect(() => {
    api.get("/guru/")
      .then((res) => setGuru(res.data.results ?? res.data))
      .catch(console.error);
  }, []);

  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="font-bold uppercase tracking-widest text-emerald-700">
            Tenaga Pendidik
          </p>

          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-gray-950">
            Guru dan Pengajar
          </h1>

          <p className="mt-4 text-base leading-7 text-gray-600">
            Kenali tenaga pendidik yang berperan dalam membimbing dan
            mengembangkan potensi siswa di sekolah kami.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {guru.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {item.foto ? (
                <img
                  src={getMediaUrl(item.foto)}
                  alt={item.nama}
                  className="h-72 w-full object-cover"
                />
              ) : (
                <div className="flex h-72 items-center justify-center bg-emerald-50 font-medium text-emerald-700">
                  Foto belum tersedia
                </div>
              )}

              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-950">
                  {item.nama}
                </h2>

                <p className="mt-2 font-semibold text-emerald-700">
                  {item.jabatan}
                </p>

                <p className="mt-2 text-sm font-medium text-gray-500">
                  {item.mata_pelajaran}
                </p>

                <p className="mt-4 text-sm leading-7 text-gray-700">
                  {item.deskripsi}
                </p>
              </div>
            </article>
          ))}
        </div>

        {guru.length === 0 && (
          <p className="py-12 text-center font-medium text-gray-500">
            Belum ada data guru.
          </p>
        )}
      </section>
    </main>
  );
}
