import Link from 'next/link';
import Image from 'next/image';
import Header from '../../../components/Header';

// Data Proyek (Contoh)
// Nanti, Anda bisa mengisi ini dengan proyek-proyek asli Anda
const projects = [
  {
    title: "Proyek Portofolio (Situs Ini)",
    description: "Situs portofolio pribadi yang dibangun dengan Next.js dan Tailwind CSS untuk menampilkan karya dan keahlian saya.",
    image: "https://picsum.photos/seed/portofolio/400/200",
    tech: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    liveUrl: "#", // Ganti dengan URL demo jika ada
    githubUrl: "#", // Ganti dengan URL GitHub Anda
  },
  {
    title: "Aplikasi Catatan Sederhana",
    description: "Sebuah aplikasi web CRUD (Create, Read, Update, Delete) sederhana untuk mengelola catatan harian.",
    image: "https://picsum.photos/seed/catatan/400/200",
    tech: ["React", "Vite", "CSS3"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

export default function ProyekPage() {
  return (
    <div className="flex flex-col items-center min-h-screen"><Header />

    <main className="flex flex-col items-center p-8 min-h-screen">
      <section className="w-full max-w-4xl">
        <h1 className="text-4xl font-bold text-center">Proyek Saya</h1>
        <p className="text-center text-gray-600 mt-2">
          Berikut adalah beberapa proyek yang pernah saya kerjakan.
        </p>

        {/* Grid untuk Kartu Proyek */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.title} className="border rounded-lg overflow-hidden shadow-lg">
              <Image
                src={project.image}
                alt={`Screenshot dari ${project.title}`}
                width={400}
                height={200}
                className="w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="mt-2 text-gray-700">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="bg-gray-200 text-gray-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex gap-4">
                  <Link href={project.liveUrl} className="text-blue-500 hover:underline">
                    Live Demo
                  </Link>
                  <Link href={project.githubUrl} className="text-blue-500 hover:underline">
                    Kode Sumber
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
    </div>
  );
}