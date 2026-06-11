"use client"

import { useState } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"

export default function ProposalPage() {
  const router = useRouter()
  const params = useParams()
  const [form, setForm] = useState({ description: "", price: "", deliveryDays: "" })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const res = await fetch("/api/proposals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        price: parseFloat(form.price),
        deliveryDays: parseInt(form.deliveryDays),
        projectId: params.id,
      }),
    })
    if (res.ok) router.push(`/projects/${params.id}`)
    else {
      const data = await res.json()
      setError(data.error || "Error al enviar propuesta")
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <Link href="/dashboard"><h1 className="text-2xl font-bold text-orange-500">Workana</h1></Link>
        <Link href={`/projects/${params.id}`} className="text-sm text-gray-600 hover:text-orange-500">← Volver</Link>
      </nav>

      <main className="max-w-2xl mx-auto px-8 py-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Enviar propuesta</h2>

        <div className="bg-white rounded-xl shadow-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Descripción de tu propuesta</label>
              <textarea name="description" value={form.description} onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 h-32 resize-none"
                placeholder="Explica cómo abordarías este proyecto..." required />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tu precio (USD)</label>
              <input name="price" type="number" value={form.price} onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="500" required />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Días de entrega</label>
              <input name="deliveryDays" type="number" value={form.deliveryDays} onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="15" required />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button type="submit" disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-50">
              {loading ? "Enviando..." : "Enviar propuesta"}
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}