import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"

export async function POST(req: Request) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: "No autorizado" }, { status: 401 })

  const { title, description, budget, categoryId } = await req.json()

  const user = await prisma.user.findUnique({ where: { email: session.user?.email! } })
  if (!user) return NextResponse.json({ error: "Usuario no encontrado" }, { status: 404 })

  const project = await prisma.project.create({
    data: { title, description, budget, categoryId, clientId: user.id },
  })

  return NextResponse.json(project, { status: 201 })
}