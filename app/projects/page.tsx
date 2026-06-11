import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function ProjectsPage() {
  const session = await auth()
  if (!session) redirect("/login")

  const projects = await prisma.project.findMany({
    include: { category: true, client: true, proposals: true },
    orderBy: { createdAt: "desc" },
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <Link href="/dashboard"><h1 className="text-2xl font-bold text-orange-500">Workana</h1></Link>
        <div className="flex items-center gap-6">
          <Link href="/projects/new" className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-2 rounded-lg">
            + Publicar proyecto
          </Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-8 py-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Proyectos disponibles</h2>
        <p className="text-gray-500 mb-8">Encuentra el proyecto ideal para ti</p>

        {projects.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg">No hay proyectos publicados aún</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link key={project.id} href={`/projects/${project.id}`}>
                <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition border border-gray-100">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full">
                      {project.category.name}
                    </span>
                    <span className="text-xs text-gray-400">{project.proposals.length} propuestas</span>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">{project.title}</h4>
                  <p className="text-gray-500 text-sm line-clamp-3">{project.description}</p>
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                    <span className="text-orange-500 font-bold text-lg">${project.budget}</span>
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