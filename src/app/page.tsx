
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api, { getMediaUrl } from "@/lib/api";
import { ArrowRight, BookOpen, School, Users } from "lucide-react";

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

interface Berita {
  id: number;
  judul: string;
  slug: string;
  ringkasan: string;
  thumbnail: string | null;
  published_at: string | null;
}

function getResults<T>(data: T[] | { results: T[] }): T[] {
  return Array.isArray(data) ? data : data.results ?? [];
}

export default function Home() {
  const [profil, setProfil] = useState<Profil | null>(null);
  const [berita, setBerita] = useState<Berita[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [profilRes, beritaRes] = await Promise.all([
          api.get("/profil/"),
          api.get("/berita/"),
        ]);

        const profilData = getResults<Profil>(profilRes.data);
        const beritaData = getResults<Berita>(beritaRes.data);

        setProfil(profilData[0] ?? null);
        setBerita(beritaData.slice(0, 3));
      } catch (error) {
        console.error("Gagal mengambil data API:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-white">
        <p className="font-medium text-emerald-700">
          Memuat informasi sekolah...
        </p>
      </div>
    );
  }

  const heroStyle = profil?.background_hero
    ? {
        backgroundImage: `linear-gradient(rgba(6,40,28,.78), rgba(6,40,28,.78)), url("${getMediaUrl(profil.background_hero)}")`,
      }
    : {};

  return (
    <main className="bg-white text-gray-900">
      {/* HERO */}
      <section
        className="bg-emerald-950 bg-cover bg-center px-6 py-28 text-white md:py-40"
        style={heroStyle}
      >
        <div className="mx-auto max-w-7xl">
          <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white">
            Selamat Datang di Website SD MPU Gedongan Colomadu
          </span>

          <h1 className="mt-7 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            {profil?.nama_sekolah || "Sekolah Kita"}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50 md:text-lg">
            {profil?.deskripsi ||
              "Membentuk generasi ulil albab, berakhlak mulia, kreatif dan mandiri"}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/profil"
              className="rounded-xl bg-white px-6 py-3 font-bold text-emerald-900 transition hover:bg-emerald-50"
            >
              Tentang Sekolah
            </Link>

            <Link
              href="/kontak"
              className="rounded-xl border border-white px-6 py-3 font-bold text-white transition hover:bg-white/10"
            >
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>

      {/* MENU UTAMA */}
      <section className="mx-auto grid max-w-7xl gap-6 bg-white px-6 py-20 md:grid-cols-3">
        {[
          { icon: School, title: "Profil Sekolah", href: "/profil" },
          { icon: Users, title: "Tenaga Pendidik", href: "/guru" },
          { icon: BookOpen, title: "Informasi Sekolah", href: "/berita" },
        ].map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="group rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <item.icon
              className="mb-5 text-emerald-700"
              size={35}
            />

            <h2 className="text-lg font-bold text-gray-950">
              {item.title}
            </h2>

            <p className="mt-2 text-sm leading-7 text-gray-600">
              Lihat informasi lebih lanjut tentang sekolah.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 transition group-hover:text-emerald-900">
              Selengkapnya <ArrowRight size={16} />
            </span>
          </Link>
        ))}
      </section>

      {/* VISI DAN MISI */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="font-bold uppercase tracking-widest text-emerald-700">
              Mengenal Sekolah
            </p>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-950">
              Visi dan Misi
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-emerald-800">
                Visi
              </h3>

              <p className="leading-8 text-gray-700">
                {profil?.visi || "Informasi visi sekolah belum tersedia."}
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <h3 className="mb-4 text-xl font-bold text-emerald-800">
                Misi
              </h3>

              <p className="whitespace-pre-line leading-8 text-gray-700">
                {profil?.misi || "Informasi misi sekolah belum tersedia."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BERITA SEKOLAH */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="font-bold uppercase tracking-widest text-emerald-700">
                Informasi Terkini
              </p>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-950">
                Berita Sekolah
              </h2>
            </div>

            <Link
              href="/berita"
              className="text-sm font-bold text-emerald-700 transition hover:text-emerald-900"
            >
              Semua berita →
            </Link>
          </div>

          {berita.length === 0 ? (
            <p className="rounded-xl border border-gray-200 bg-white p-6 text-gray-600">
              Belum ada berita yang dipublikasikan.
            </p>
          ) : (
            <div className="grid gap-8 md:grid-cols-3">
              {berita.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  {item.thumbnail ? (
                    <img
                      src={getMediaUrl(item.thumbnail)}
                      alt={item.judul}
                      className="h-48 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-48 items-center justify-center bg-emerald-50 text-emerald-700">
                      <BookOpen size={40} />
                    </div>
                  )}

                  <div className="p-6">
                    {item.published_at && (
                      <p className="mb-3 text-xs font-medium text-gray-500">
                        {new Date(item.published_at).toLocaleDateString(
                          "id-ID",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          }
                        )}
                      </p>
                    )}

                    <h3 className="text-lg font-bold leading-7 text-gray-950">
                      {item.judul}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-gray-600">
                      {item.ringkasan}
                    </p>

                    <Link
                      href={`/berita/${item.id}`}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-900"
                    >
                      Baca Selengkapnya
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
