import { Hono } from 'hono'
import { cors } from 'hono/cors'

type Env = {
  DB: any
}

const app = new Hono<{ Bindings: Env }>()

// Izinkan akses API dari frontend Vue
app.use('/*', cors())

app.get('/', (c) => {
  return c.text('FindIt API aktif!')
})

// Ambil semua barang (lost & found)
app.get('/api/items', async (c) => {
  const { results } = await c.env.DB.prepare(
    'SELECT * FROM items ORDER BY id DESC'
  ).all()
  return c.json(results)
})

// Tambah laporan barang baru
// app.post('/api/items', async (c) => {
//   const { name, location, date, type } = await c.req.json() as { name: string; location: string; date: string; type: string }
//   await c.env.DB.prepare(
//     'INSERT INTO items (name, location, date, type) VALUES (?, ?, ?, ?)'
//   ).bind(name, location, date, type).run()

//   return c.json({ message: 'Barang berhasil ditambahkan' }, 201)
// })
app.post('/api/items', async (c) => {
  const { name, location, date, type, description, contact } =
    await c.req.json() as {
      name: string
      location: string
      date: string
      type: string
      description: string
      contact: string
    }

  await c.env.DB.prepare(
    `INSERT INTO items (name, location, date, type, description, contact)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).bind(name, location, date, type, description, contact).run()

  return c.json({ message: 'Barang berhasil ditambahkan' }, 201)
})

export default app