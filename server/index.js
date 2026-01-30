import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const app = express()

app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

app.get('/health', (_req, res) => res.json({ status: 'ok' }))

app.get('/books', async (req, res) => {
  const page = Number(req.query.page ?? 1)
  const pageSize = Number(req.query.pageSize ?? 10)
  const keyword = String(req.query.keyword ?? '').trim()

  const where = keyword
    ? {
        OR: ['name', 'author', 'category', 'remark'].map((field) => ({
          [field]: { contains: keyword, mode: 'insensitive' }
        }))
      }
    : {}

  const [total, items] = await Promise.all([
    prisma.book.count({ where }),
    prisma.book.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize
    })
  ])

  res.json({ data: { items, total, page, pageSize } })
})

app.post('/books', async (req, res) => {
  const { name, author, category, remark = '' } = req.body ?? {}
  if (!name || !author || !category) {
    return res.status(400).json({ error: 'name/author/category required' })
  }
  try {
    const created = await prisma.book.create({
      data: { name, author, category, remark }
    })
    res.status(201).json({ data: created })
  } catch (err) {
    if (err.code === 'P2002') {
      return res.status(409).json({ error: 'Book already exists (name+author)' })
    }
    console.error(err)
    res.status(500).json({ error: 'Internal error' })
  }
})

app.put('/books/:id', async (req, res) => {
  const id = Number(req.params.id)
  const { name, author, category, remark = '' } = req.body ?? {}
  if (!id || !name || !author || !category) {
    return res.status(400).json({ error: 'id/name/author/category required' })
  }
  try {
    const updated = await prisma.book.update({
      where: { id },
      data: { name, author, category, remark }
    })
    res.json({ data: updated })
  } catch (err) {
    if (err.code === 'P2025') {
      return res.status(404).json({ error: 'Not found' })
    }
    if (err.code === 'P2002') {
      return res.status(409).json({ error: 'Book already exists (name+author)' })
    }
    console.error(err)
    res.status(500).json({ error: 'Internal error' })
  }
})

app.delete('/books/:id', async (req, res) => {
  const id = Number(req.params.id)
  if (!id) return res.status(400).json({ error: 'id required' })
  try {
    await prisma.book.delete({ where: { id } })
    res.json({ data: true })
  } catch (err) {
    if (err.code === 'P2025') {
      return res.status(404).json({ error: 'Not found' })
    }
    console.error(err)
    res.status(500).json({ error: 'Internal error' })
  }
})

const PORT = process.env.PORT || 5174
app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`)
})
