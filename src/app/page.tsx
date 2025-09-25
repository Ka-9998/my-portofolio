import Link from 'next/link';
import Header from '../../components/Header';

export default function Home() {
  return (
    <div className="flex flex-col items-center min-h-screen">
      <Header />

    <main className="flex flex-col items-center p-8">
      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-4xl font-bold">Salman</h1>
        <p className="text-xl text-gray-600 mt-2">Web Developer</p>
        <p className="mt-4 max-w-lg">
          Saya membangun aplikasi web yang cepat dan menarik dari ide hingga menjadi kenyataan.
        </p>
        <Link 
          href="/proyek"
          className="mt-8 inline-block bg-blue-500 text-white font-bold py-2 px-6 rounded"
        >
          Lihat Proyek Saya
        </Link>
      </section>

      {/* Project Preview Section */}
      <section className="w-full max-w-4xl mt-16">
        <h2 className="text-3xl font-bold text-center">Proyek Unggulan</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Project Card 1 (Contoh) */}
          <div className="border rounded-lg p-4">
            <h3 className="text-xl font-bold">Nama Proyek 1</h3>
            <p className="mt-2">Deskripsi singkat tentang proyek pertama Anda.</p>
          </div>
          {/* Project Card 2 (Contoh) */}
          <div className="border rounded-lg p-4">
            <h3 className="text-xl font-bold">Nama Proyek 2</h3>
            <p className="mt-2">Deskripsi singkat tentang proyek kedua Anda.</p>
          </div>
        </div>
      </section>
    </main>
    </div>
  )
}