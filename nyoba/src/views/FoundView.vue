
<template>
  <div class="found-page">
    <Navbar />

    <main class="container">

      <section class="page-header">
        <span class="tag">FOUND ITEMS</span>
        <h1>Barang Ditemukan</h1>
        <p>
          Berikut daftar barang yang telah ditemukan.
          Siapa tahu salah satunya adalah milikmu!
        </p>
      </section>

      <section class="search-section">
        <input
          v-model="search"
          type="text"
          placeholder="Cari nama barang atau lokasi..."
        />

        <select v-model="selectedCategory">
          <option value="all">Semua Barang</option>
          <option value="Elektronik">Elektronik</option>
          <option value="Aksesoris">Aksesoris</option>
          <option value="Lainnya">Lainnya</option>
        </select>
      </section>

      <section class="items-section">
        <div class="section-heading">
          <div>
            <h2>Daftar Barang Ditemukan</h2>
            <p>{{ filteredItems.length }} barang ditemukan</p>
          </div>
        </div>

        <div v-if="filteredItems.length" class="item-grid">
          <ItemCard
            v-for="item in filteredItems"
            :key="item.id"
            :item="item"
          />
        </div>

        <div v-else class="empty-state">
          <div>📦</div>
          <h3>Barang tidak ditemukan</h3>
          <p>Coba gunakan kata pencarian lainnya.</p>
        </div>
      </section>

    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Navbar from '../components/Navbar.vue'
import ItemCard from '../components/ItemCard.vue'

interface Item {
  id: number
  name: string
  location: string
  date: string
  type: 'lost' | 'found'
  category: string
}

const search = ref('')
const selectedCategory = ref('all')

const items: Item[] = [
  {
    id: 1,
    name: 'Botol Minum',
    location: 'Perpustakaan Kampus',
    date: '2 Desember 2026',
    type: 'found',
    category: 'Lainnya'
  },
  {
    id: 2,
    name: 'Earphone Bluetooth',
    location: 'Ruang Kelas',
    date: '2 Desember 2026',
    type: 'found',
    category: 'Elektronik'
  },
  {
    id: 3,
    name: 'Jam Tangan',
    location: 'Area Parkir',
    date: '3 Desember 2026',
    type: 'found',
    category: 'Aksesoris'
  },
  {
    id: 4,
    name: 'Flashdisk',
    location: 'Laboratorium Komputer',
    date: '3 Desember 2026',
    type: 'found',
    category: 'Elektronik'
  },
  {
    id: 5,
    name: 'Payung Hitam',
    location: 'Aula Kampus',
    date: '3 Desember 2026',
    type: 'found',
    category: 'Lainnya'
  },
  {
    id: 6,
    name: 'Dompet Cokelat',
    location: 'Kantin Kampus',
    date: '3 Desember 2026',
    type: 'found',
    category: 'Aksesoris'
  }
]

const filteredItems = computed(() => {
  return items.filter(item => {
    const keyword = search.value.toLowerCase()

    const matchSearch =
      item.name.toLowerCase().includes(keyword) ||
      item.location.toLowerCase().includes(keyword)

    const matchCategory =
      selectedCategory.value === 'all' ||
      item.category === selectedCategory.value

    return matchSearch && matchCategory
  })
})
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: auto;
  padding: 40px 24px;
}

.page-header {
  background: #eff6ff;
  padding: 45px;
  border-radius: 18px;
  margin-bottom: 30px;
}

.tag {
  color: #2563eb;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 2px;
}

.page-header h1 {
  font-size: 36px;
  margin: 15px 0;
  color: #1e293b;
}

.page-header p {
  color: #64748b;
  line-height: 1.7;
}

.search-section {
  display: flex;
  gap: 15px;
  margin-bottom: 35px;
}

.search-section input,
.search-section select {
  padding: 14px;
  border: 1px solid #e2e8f0;
  border-radius: 9px;
  font-size: 14px;
  background: white;
}

.search-section input {
  flex: 1;
}

.search-section select {
  min-width: 180px;
}

.section-heading {
  margin-bottom: 22px;
}

.section-heading h2 {
  color: #1e293b;
}

.section-heading p {
  color: #64748b;
  margin-top: 7px;
}

.item-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.empty-state {
  text-align: center;
  background: white;
  padding: 60px 20px;
  border-radius: 14px;
  border: 1px solid #e5e7eb;
}

.empty-state div {
  font-size: 55px;
}

.empty-state h3 {
  margin: 15px 0;
}

.empty-state p {
  color: #64748b;
}

@media (max-width: 750px) {
  .page-header {
    padding: 30px 22px;
  }

  .page-header h1 {
    font-size: 28px;
  }

  .search-section {
    flex-direction: column;
  }

  .search-section select {
    width: 100%;
  }

  .item-grid {
    grid-template-columns: 1fr;
  }
}
</style>
