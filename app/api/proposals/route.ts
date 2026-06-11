import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"

export async function POST(req: Request) {
  const session = await auth()
  if (!session) return NextResponse.json({ error: "No autorizado" }, { status: 401 })

  const { description, price, deliveryDays, projectId } = await req.json()

  const user = await prisma.user.findUnique({ where: { email: session.user?.email! } })
  if (!user) return NextResponse.json({ error: "Usuario no encontrado" }, { status: 404 })

  const existing = await prisma.proposal.findFirst({
    where: { projectId, freelancerId: user.id }
  })
  if (existing) return NextResponse.json({ error: "Ya enviaste una propuesta" }, { status: 400 })

  const proposal = await prisma.proposal.create({
    data: { description, price, deliveryDays, projectId, freelancerId: user.id },
  })

  return NextResponse.json(proposal, { status: 201 })
}