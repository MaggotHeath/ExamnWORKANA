import { auth } from "@/auth"
import { redirect } from "next/navigation"

export default async function DashboardPage() {
  const session = await auth()

  if (!session) redirect("/login")

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-orange-500">Workana</h1>
        <span className="text-gray-600">Hola, {session.user?.name} 👋</span>
      </nav>
      <main className="max-w-5xl mx-auto px-8 py-10">
        <h2 className="text-xl font-semibold text-gray-800">Dashboard</h2>
        <p className="text-gray-500 mt-2">Bienvenido a tu panel de control.</p>
      </main>
    </div>
  )
}