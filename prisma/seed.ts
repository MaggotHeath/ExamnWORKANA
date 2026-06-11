import "dotenv/config"
import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import { Pool } from "pg"

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  const categories = [
    "Desarrollo Web", "Diseño Gráfico", "Marketing Digital",
    "Redacción", "Móvil", "Base de Datos", "SEO", "Video y Animación"
  ]

  for (const name of categories) {
    await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    })
  }
  console.log("Categorías creadas!")
}

main().catch(console.error).finally(() => pool.end())