import Link from 'next/link';

export default function Header() {
  return (
    <header className="w-full max-w-4xl flex justify-between items-center py-6">
      <Link href="/" className="text-xl font-bold">
        Salman
      </Link>
      <nav className="flex gap-6">
        <Link href="/" className="text-gray-600 hover:text-black">
          Beranda
        </Link>
        <Link href="/tentang" className="text-gray-600 hover:text-black">
          Tentang
        </Link>
        <Link href="/proyek" className="text-gray-600 hover:text-black">
          Proyek
        </Link>
        <Link href="/kontak" className="text-gray-600 hover:text-black">
          Kontak
        </Link>
      </nav>
    </header>
  )
}