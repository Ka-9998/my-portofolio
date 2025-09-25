import Image from 'next/image';
import Header from '../../../components/Header';

export default function TentangPage() {
  return (
    <div className="flex flex-col items-center min-h-screen"><Header />

    <main className="w-full max-w-4xl p-8">
      <h1 className="text-4xl font-bold text-center">Tentang Saya</h1>

        {/* Bagian Perkenalan & Foto (Grid Layout) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          
          {/* Kolom Teks (2/3 dari lebar di layar besar) */}
          <div className=" md:col-span-2">
            <p className="text-justify text-lg leading-relaxed">
              Halo! Saya Salman, seorang web developer dengan semangat untuk menciptakan
              pengalaman digital yang intuitif dan menarik. Perjalanan saya di dunia 
              pemrograman dimulai dari rasa penasaran sederhana, yang kemudian berkembang 
              menjadi gairah untuk memecahkan masalah dan membangun sesuatu yang bermanfaat.
            </p>
            <p className="mt-4 text-lg leading-relaxed">
              Di luar coding, saya suka [Sebutkan hobi Anda, misal: membaca buku, 
              menjelajahi kedai kopi baru, atau bersepeda].
            </p>
          </div>

          {/* Kolom Gambar (1/3 dari lebar di layar besar) */}
          <div className="flex justify-center md:justify-end">
            <Image
              src="https://picsum.photos/200" // Sumber gambar baru yang lebih baik
              alt="Foto profil placeholder"
              width={200}
              height={200}
              className="rounded-full object-cover shadow-lg"
            />
          </div>
        </div>

        {/* Bagian Keahlian */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center">Keahlian Saya</h2>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-xl font-semibold">Bahasa</h3>
              <ul className="mt-2 text-gray-600">
                <li>JavaScript (ES6+)</li>
                <li>TypeScript</li>
                <li>HTML5 & CSS3</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Framework</h3>
              <ul className="mt-2 text-gray-600">
                <li>React</li>
                <li>Next.js</li>
                <li>Tailwind CSS</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Alat Bantu</h3>
              <ul className="mt-2 text-gray-600">
                <li>Git & GitHub</li>
                <li>VS Code</li>
                <li>Figma</li>
              </ul>
            </div>
          </div>
        </div>
    </main>
    </div>
  );
}