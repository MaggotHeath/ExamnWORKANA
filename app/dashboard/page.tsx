import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { prisma } from "@/lib/prisma"
import { signOut } from "@/auth"

export default async function DashboardPage() {
  const session = await auth()
  if (!session) redirect("/login")

  const projects = await prisma.project.findMany({
    include: { category: true, client: true, proposals: true },
    orderBy: { createdAt: "desc" },
    take: 6,
  })

  const totalProjects = await prisma.project.count()
  const totalUsers = await prisma.user.count()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-8">
          <h1 className="text-2xl font-bold text-orange-500">Workana</h1>
          <div className="hidden md:flex items-center gap-6">
            <Link href="/projects" className="text-gray-600 hover:text-orange-500 text-sm font-medium transition">Proyectos</Link>
            <Link href="/projects/new" className="text-gray-600 hover:text-orange-500 text-sm font-medium transition">Publicar</Link>
            <Link href="/profile" className="text-gray-600 hover:text-orange-500 text-sm font-medium transition">Mi Perfil</Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500 hidden md:block">{session.user?.name}</span>
          <form action={async () => { "use server"; await signOut({ redirectTo: "/login" }) }}>
            <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-2 rounded-lg transition font-medium">
              Cerrar sesión
            </button>
          </form>
        </div>
      </nav>

      {/* Hero */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-400 text-white py-16 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-3">Bienvenido, {session.user?.name?.split(" ")[0]} 👋</h2>
          <p className="text-orange-100 text-lg mb-8">Encuentra los mejores proyectos freelance o publica el tuyo</p>
          <div className="flex gap-4 flex-wrap">
            <Link href="/projects" className="bg-white text-orange-500 font-semibold px-6 py-3 rounded-lg hover:bg-orange-50 transition">
              Explorar proyectos
            </Link>
            <Link href="/projects/new" className="border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-orange-600 transition">
              Publicar proyecto
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-6xl mx-auto px-8 -mt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Proyectos publicados", value: totalProjects },
            { label: "Profesionales", value: totalUsers },
            { label: "Categorías", value: 8 },
            { label: "Propuestas activas", value: projects.reduce((a, p) => a + p.proposals.length, 0) },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-5 text-center border border-gray-100">
              <p className="text-3xl font-bold text-orange-500">{stat.value}</p>
              <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Proyectos recientes */}
      <main className="max-w-6xl mx-auto px-8 py-10">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-xl font-bold text-gray-800">Proyectos recientes</h3>
            <p className="text-gray-500 text-sm mt-1">Los últimos proyectos publicados en la plataforma</p>
          </div>
          <Link href="/projects" className="text-orange-500 hover:text-orange-600 text-sm font-medium">
            Ver todos →
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
            <p className="text-4xl mb-4">📋</p>
            <p className="text-gray-500 text-lg">No hay proyectos aún</p>
            <Link href="/projects/new" className="text-orange-500 hover:underline text-sm mt-2 inline-block">
              Sé el primero en publicar
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link key={project.id} href={`/projects/${project.id}`}>
                <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition cursor-pointer border border-gray-100 h-full flex flex-col">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-medium">
                      {project.category.name}
                    </span>
                    <span className="text-xs text-gray-400">{project.proposals.length} propuestas</span>
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2 text-lg">{project.title}</h4>
                  <p className="text-gray-500 text-sm line-clamp-2 flex-1">{project.description}</p>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                    <span className="text-orange-500 font-bold text-xl">${project.budget}</span>
                    <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded">{project.client.name}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8 px-8 mt-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h2 className="text-xl font-bold text-orange-500">Workana</h2>
          <p className="text-gray-400 text-sm">© 2026 Workana MVP — Seminario de Software</p>
        </div>
      </footer>
    </div>
  )
}