import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { prisma } from "@/lib/prisma"

export default async function DashboardPage() {
  const session = await auth()
  if (!session) redirect("/login")

  const projects = await prisma.project.findMany({
    include: { category: true, client: true },
    orderBy: { createdAt: "desc" },
    take: 6,
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-orange-500">Workana</h1>
        <div className="flex items-center gap-6">
          <Link href="/projects" className="text-gray-600 hover:text-orange-500 text-sm">Proyectos</Link>
          <Link href="/projects/new" className="text-gray-600 hover:text-orange-500 text-sm">Publicar Proyecto</Link>
          <Link href="/profile" className="text-gray-600 hover:text-orange-500 text-sm">Mi Perfil</Link>
          <Link href="/api/auth/signout" className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-2 rounded-lg">
            Cerrar sesión
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <div className="bg-orange-500 text-white py-12 px-8 text-center">
        <h2 className="text-3xl font-bold mb-2">Hola, {session.user?.name} 👋</h2>
        <p className="text-orange-100 mb-6">Encuentra los mejores proyectos freelance</p>
        <Link href="/projects" className="bg-white text-orange-500 font-semibold px-6 py-3 rounded-lg hover:bg-orange-50">
          Ver proyectos disponibles
        </Link>
      </div>

      {/* Proyectos recientes */}
      <main className="max-w-6xl mx-auto px-8 py-10">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-gray-800">Proyectos recientes</h3>
          <Link href="/projects/new" className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-2 rounded-lg">
            + Publicar proyecto
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg">No hay proyectos aún</p>
            <Link href="/projects/new" className="text-orange-500 hover:underline text-sm mt-2 inline-block">
              Sé el primero en publicar
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link key={project.id} href={`/projects/${project.id}`}>
                <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition cursor-pointer border border-gray-100">
                  <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full">
                    {project.category.name}
                  </span>
                  <h4 className="font-semibold text-gray-800 mt-3 mb-2">{project.title}</h4>
                  <p className="text-gray-500 text-sm line-clamp-2">{project.description}</p>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-orange-500 font-bold">${project.budget}</span>
                    <span className="text-xs text-gray-400">{project.client.name}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}