export interface Item {
  id: number
  name: string
  location: string
  date: string
  type: 'lost' | 'found'
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8787'

export async function getItems(): Promise<Item[]> {
  const response = await fetch(`${API_URL}/api/items`)

  if (!response.ok) {
    throw new Error(`Gagal mengambil data: ${response.status}`)
  }

  return response.json()
}

export async function createItem(data: {
  name: string
  location: string
  date: string
  type: 'lost' | 'found'
  description: string
  contact: string
}) {
  const response = await fetch(`${API_URL}/api/items`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })

  if (!response.ok) {
    throw new Error(`Gagal mengirim laporan: ${response.status}`)
  }

  return response.json()
}