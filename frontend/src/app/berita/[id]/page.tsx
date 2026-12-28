
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import api, { getMediaUrl } from "@/lib/api";
import { ArrowLeft, CalendarDays } from "lucide-react";

interface Berita {
  id: number;
  judul: string;
  slug: string;
  ringkasan: string;
  konten: string;
  thumbnail: string | null;
  published_at: string | null;
}

export default function DetailBeritaPage() {
  const params = useParams();
  const id = params.id as string;

  const [berita, setBerita] = useState<Berita | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDetail() {
      try {
        const response = await api.get(`/berita/${id}/`);
        setBerita(response.data);
      } catch (error) {
        console.error("Gagal mengambil detail berita:", error);
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white py-20 text-center text-gray-600">
        Memuat berita...
      </div>
    );
  }

  if (!berita) {
    return (
      <div className="min-h-screen bg-white py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900">
          Berita tidak ditemukan
        </h1>
        <Link
          href="/berita"
          className="mt-4 inline-block font-semibold text-emerald-700 hover:text-emerald-900"
        >
          Kembali ke Berita
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <article className="mx-auto max-w-4xl px-6 py-16">
        <Link
          href="/berita"
          className="mb-8 inline-flex items-center gap-2 font-semibold text-emerald-700 transition hover:text-emerald-900"
        >
          <ArrowLeft size={18} />
          Kembali ke Berita
        </Link>

        {berita.thumbnail && (
          <img
            src={getMediaUrl(berita.thumbnail)}
            alt={berita.judul}
            className="mb-8 h-64 w-full rounded-2xl object-cover shadow-sm md:h-96"
          />
        )}

        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-950 md:text-4xl">
          {berita.judul}
        </h1>

        {berita.published_at && (
          <p className="mt-5 flex items-center gap-2 text-sm text-gray-500">
            <CalendarDays size={17} className="text-emerald-700" />
            {new Date(berita.published_at).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        )}

        <p className="mt-8 border-l-4 border-emerald-600 pl-5 text-lg font-semibold leading-8 text-gray-700">
          {berita.ringkasan}
        </p>

        <div className="mt-8 whitespace-pre-line text-base leading-8 text-gray-700">
          {berita.konten}
        </div>
      </article>
    </main>
  );
}
