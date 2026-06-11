import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await auth()
  if (!session) redirect("/login")

  const project = await prisma.project.findUnique({
    where: { id },
    include: { category: true, client: true, proposals: { include: { freelancer: true } } },
  })

  if (!project) redirect("/projects")

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <Link href="/dashboard"><h1 className="text-2xl font-bold text-orange-500">Workana</h1></Link>
        <Link href="/projects" className="text-sm text-gray-600 hover:text-orange-500">← Volver</Link>
      </nav>

      <main className="max-w-4xl mx-auto px-8 py-10">
        <div className="bg-white rounded-xl shadow-sm p-8 mb-6">
          <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full">
            {project.category.name}
          </span>
          <h2 className="text-2xl font-bold text-gray-800 mt-4 mb-2">{project.title}</h2>
          <p className="text-gray-500 mb-6">{project.description}</p>

          <div className="flex gap-8 border-t pt-4">
            <div>
              <p className="text-xs text-gray-400">Presupuesto</p>
              <p className="text-orange-500 font-bold text-xl">${project.budget}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Cliente</p>
              <p className="font-medium text-gray-700">{project.client.name}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Propuestas</p>
              <p className="font-medium text-gray-700">{project.proposals.length}</p>
            </div>
          </div>
        </div>

        {session.user?.email !== project.client.email && (
          <div className="bg-white rounded-xl shadow-sm p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Enviar propuesta</h3>
            <Link href={`/projects/${project.id}/proposal`}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg inline-block">
              Enviar propuesta
            </Link>
          </div>
        )}

        {project.proposals.length > 0 && session.user?.email === project.client.email && (
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Propuestas recibidas</h3>
            <div className="space-y-4">
              {project.proposals.map(p => (
                <div key={p.id} className="border border-gray-100 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <p className="font-medium text-gray-800">{p.freelancer.name}</p>
                    <span className="text-orange-500 font-bold">${p.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm mt-2">{p.description}</p>
                  <p className="text-xs text-gray-400 mt-1">Entrega: {p.deliveryDays} días</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}