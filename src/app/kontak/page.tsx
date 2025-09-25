import Header from "../../../components/Header";

export default function KontakPage() {
  return (
    <div className="flex flex-col items-center min-h-screen">
      <Header />
      <main className="w-full max-w-2xl p-8 flex-grow flex flex-col justify-center">
        <h1 className="text-4xl font-bold text-center">Hubungi Saya</h1>
        <p className="text-center text-gray-600 mt-4">
          Saya selalu terbuka untuk diskusi, jangan ragu untuk menghubungi saya.
        </p>

        <div className="mt-12 text-center">
          <div className="mt-4">
            <h3 className="text-lg font-semibold text-gray-800">Email</h3>
            <a href="mailto:emailanda@contoh.com" className="text-blue-500 hover:underline">
              emailanda@contoh.com
            </a>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-800">LinkedIn</h3>
            <a href="#" className="text-blue-500 hover:underline">
              nama-profil-linkedin
            </a>
          </div>
          
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-800">GitHub</h3>
            <a href="#" className="text-blue-500 hover:underline">
              nama-pengguna-github
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}