
"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";

interface Ekstrakurikuler {
  id: number;
  nama: string;
  deskripsi: string;
  pembina: string;
  jadwal: string;
  foto: string | null;
}

export default function EkstrakurikulerPage() {
  const [data, setData] = useState<Ekstrakurikuler[]>([]);

  useEffect(() => {
    api.get("/ekstrakurikuler/")
      .then((res) => setData(res.data.results ?? res.data))
      .catch(console.error);
  }, []);

  return (
    <section className="mx-auto min-h-screen max-w-7xl px-6 py-16">
      <div className="mb-10">
        <p className="font-semibold text-green-700">Kegiatan Siswa</p>
        <h1 className="mt-2 text-4xl font-bold">Ekstrakurikuler</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {data.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-2xl border">
            {item.foto ? (
              <img src={item.foto} alt={item.nama} className="h-52 w-full object-cover" />
            ) : (
              <div className="flex h-52 items-center justify-center bg-green-50 text-green-700">
                Foto belum tersedia
              </div>
            )}
            <div className="p-6">
              <h2 className="text-xl font-bold">{item.nama}</h2>
              <p className="mt-3 text-sm leading-7 text-gray-600">{item.deskripsi}</p>
              <p className="mt-4 text-sm text-gray-500">Pembina: {item.pembina || "-"}</p>
              <p className="mt-1 text-sm text-gray-500">Jadwal: {item.jadwal || "-"}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
