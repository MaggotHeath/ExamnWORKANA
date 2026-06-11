import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function ProfilePage() {
  const session = await auth()
  if (!session) redirect("/login")

  const user = await prisma.user.findUnique({
    where: { email: session.user?.email! },
    include: {
      projects: { include: { category: true, proposals: true } },
      proposals: { include: { project: true } },
    },
  })

  if (!user) redirect("/login")

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <Link href="/dashboard"><h1 className="text-2xl font-bold text-orange-500">Workana</h1></Link>
        <Link href="/api/auth/signout" className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-2 rounded-lg">
          Cerrar sesión
        </Link>
      </nav>

      <main className="max-w-4xl mx-auto px-8 py-10">
        {/* Perfil */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-6 flex items-center gap-6">
          <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
            <p className="text-gray-500">{user.email}</p>
            <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full mt-1 inline-block">
              {user.role === "CLIENT" ? "Cliente" : "Freelancer"}
            </span>
          </div>
        </div>

        {/* Mis proyectos */}
        {user.projects.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm p-8 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Mis proyectos publicados</h3>
            <div className="space-y-3">
              {user.projects.map(p => (
                <Link key={p.id} href={`/projects/${p.id}`}>
                  <div className="border border-gray-100 rounded-lg p-4 hover:border-orange-200 transition">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium text-gray-800">{p.title}</h4>
                      <span className="text-orange-500 font-bold">${p.budget}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{p.proposals.length} propuestas · {p.category.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Mis propuestas */}
        {user.proposals.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Mis propuestas enviadas</h3>
            <div className="space-y-3">
              {user.proposals.map(p => (
                <Link key={p.id} href={`/projects/${p.projectId}`}>
                  <div className="border border-gray-100 rounded-lg p-4 hover:border-orange-200 transition">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium text-gray-800">{p.project.title}</h4>
                      <span className="text-orange-500 font-bold">${p.price}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Entrega: {p.deliveryDays} días</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}