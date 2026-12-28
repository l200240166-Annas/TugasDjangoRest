
"use client";

import { useState } from "react";
import api from "@/lib/api";
import { MapPin, Mail, Phone, Send, CheckCircle } from "lucide-react";

export default function KontakPage() {
  const [form, setForm] = useState({
    nama: "",
    email: "",
    subjek: "",
    pesan: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setSuccess(false);

    try {
      await api.post("/kontak/", form);

      setSuccess(true);
      setMessage("Pesan berhasil dikirim. Terima kasih telah menghubungi kami!");
      setForm({ nama: "", email: "", subjek: "", pesan: "" });
    } catch (error) {
      console.error("Gagal mengirim pesan:", error);
      setMessage("Pesan gagal dikirim. Periksa kembali data dan koneksi API.");
    } finally {
      setLoading(false);
    }
  }

  const inputStyle =
    "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100";

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <section className="bg-emerald-900 px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-extrabold tracking-tight">
          Hubungi Kami
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-emerald-100">
          Kami siap menerima pertanyaan, saran, dan masukan dari Anda.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-gray-950">
            Informasi Kontak
          </h2>
          <p className="mt-3 leading-7 text-gray-700">
            Silakan hubungi pihak sekolah melalui informasi kontak yang tersedia.
          </p>

          <div className="mt-8 space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 text-emerald-700" />
              <div>
                <h3 className="font-bold text-gray-900">Alamat</h3>
                <p className="text-sm leading-6 text-gray-600">
                  Kompleks Masjid Sabilul Huda RT 03/RW 05, Gedongan, Colomadu Karanganyar, Jawa Tengah Indonesia.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="mt-1 text-emerald-700" />
              <div>
                <h3 className="font-bold text-gray-900">Email</h3>
                <p className="text-sm leading-6 text-gray-600">
                  mpugedongan@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="mt-1 text-emerald-700" />
              <div>
                <h3 className="font-bold text-gray-900">Telepon</h3>
                <p className="text-sm leading-6 text-gray-600">
                  081259933113
                </p>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-gray-200 bg-white p-8 shadow-md"
        >
          <h2 className="mb-6 text-2xl font-bold text-gray-950">
            Kirim Pesan
          </h2>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Nama
              </label>
              <input
                name="nama"
                value={form.nama}
                onChange={handleChange}
                required
                className={inputStyle}
                placeholder="Nama lengkap"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className={inputStyle}
                placeholder="nama@email.com"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Subjek
              </label>
              <input
                name="subjek"
                value={form.subjek}
                onChange={handleChange}
                required
                className={inputStyle}
                placeholder="Subjek pesan"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Pesan
              </label>
              <textarea
                name="pesan"
                value={form.pesan}
                onChange={handleChange}
                required
                rows={5}
                className={inputStyle}
                placeholder="Tuliskan pesan Anda..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 font-bold text-white transition hover:bg-emerald-800 disabled:opacity-60"
            >
              <Send size={18} />
              {loading ? "Mengirim..." : "Kirim Pesan"}
            </button>

            {message && (
              <p
                className={
                  success
                    ? "text-sm font-medium text-emerald-700"
                    : "text-sm font-medium text-red-600"
                }
              >
                {success && (
                  <CheckCircle className="mr-1 inline" size={16} />
                )}
                {message}
              </p>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
