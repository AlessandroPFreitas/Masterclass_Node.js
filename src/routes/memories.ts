import { z } from 'zod'
import type { FastifyInstance } from 'fastify'
import { prisma } from '../lib/prisma.js'

export function memoriesRoutes(app: FastifyInstance) {
  app.get('/memories', async () => {
    const memories = await prisma.memory.findMany()
    return memories.map((memory) => {
      return {
        id: memory.id,
        coverUrl: memory.coverUrl,
        excerpt: memory.content.substring(0, 115).concat('...'),
      }
    })
  })
  app.get('/memories/:id', async (request) => {
    const paramsSchema = z.object({
      id: z.string(),
    })
    const { id } = paramsSchema.parse(request.params)

    const memory = await prisma.memory.findUniqueOrThrow({
      where: {
        id
      }
    })

    return memory
  })
  app.post('/memories', async (request) => {
    const bodySchema = z.object({
      userId: z.string(),
      coverUrl: z.string(),
      content: z.string(),
      isPublic: z.boolean().default(false),
    })
    const { userId, coverUrl, content, isPublic } = bodySchema.parse(request.body)

    const memory = {
      userId,
      coverUrl,
      content,
      isPublic
    }
    await prisma.memory.create({ data: memory })
    return true
  })
  app.put('/memories/:id', async () => {

  })
  app.delete('/memories/:id', async () => {

  })
}