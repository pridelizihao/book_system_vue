import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const seedData = [
    {
      name: 'The Pragmatic Programmer',
      author: 'Andrew Hunt',
      category: '软件工程',
      remark: 'Pragmatic thinking'
    },
    {
      name: 'Clean Code',
      author: 'Robert C. Martin',
      category: '软件工程',
      remark: 'Code craftsmanship'
    },
    {
      name: '三体',
      author: '刘慈欣',
      category: '科幻',
      remark: '科幻经典'
    }
  ]
  for (const item of seedData) {
    await prisma.book.upsert({
      where: { name_author: { name: item.name, author: item.author } },
      update: item,
      create: item
    })
  }
}

main()
  .then(() => {
    console.log('Seed complete')
  })
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
