const API_URL = 'http://localhost:8787'

async function getItems() {
  const response = await fetch(`${API_URL}/api/items`)

  if (!response.ok) {
    throw new Error(`HTTP error ${response.status}`)
  }

  return response.json()
}