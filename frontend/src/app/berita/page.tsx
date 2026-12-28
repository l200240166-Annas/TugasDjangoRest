
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api, { getMediaUrl } from "@/lib/api";
import { CalendarDays, ArrowRight, Newspaper } from "lucide-react";

interface Berita {
  id: number;
  judul: string;
  slug: string;
  ringkasan: string;
  thumbnail: string | null;
  published_at: string | null;
}

export default function BeritaPage() {
  const [berita, setBerita] = useState<Berita[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchBerita() {
      try {
        const response = await api.get("/berita/");
        const data = response.data.results ?? response.data;
        setBerita(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Gagal mengambil berita:", err);
        setError("Berita belum dapat dimuat.");
      } finally {
        setLoading(false);
      }
    }

    fetchBerita();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-green-800 px-6 py-20 text-center text-white">
        <Newspaper className="mx-auto mb-4" size={42} />
        <h1 className="text-4xl font-bold">Berita Sekolah</h1>
        <p className="mx-auto mt-4 max-w-2xl text-green-100">
          Informasi, kegiatan, dan kabar terbaru dari sekolah kami.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        {loading ? (
          <p className="text-center text-gray-500">Memuat berita...</p>
        ) : error ? (
          <p className="text-center text-red-600">{error}</p>
        ) : berita.length === 0 ? (
          <p className="text-center text-gray-500">
            Belum ada berita yang diterbitkan.
          </p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {berita.map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {item.thumbnail ? (
                  <img
                    src={getMediaUrl(item.thumbnail)}
                    alt={item.judul}
                    className="h-52 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-52 items-center justify-center bg-green-50 text-green-700">
                    <Newspaper size={42} />
                  </div>
                )}

                <div className="p-6">
                  {item.published_at && (
                    <p className="mb-3 flex items-center gap-2 text-xs text-gray-500">
                      <CalendarDays size={15} />
                      {new Date(item.published_at).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  )}

                  <h2 className="text-xl font-bold text-gray-900">
                    {item.judul}
                  </h2>

                  <p className="mt-3 line-clamp-3 text-sm leading-7 text-gray-600">
                    {item.ringkasan}
                  </p>

                  <Link
                    href={`/berita/${item.id}`}
                    className="mt-5 inline-flex items-center gap-2 font-semibold text-green-700 hover:text-green-900"
                  >
                    Baca Selengkapnya <ArrowRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
