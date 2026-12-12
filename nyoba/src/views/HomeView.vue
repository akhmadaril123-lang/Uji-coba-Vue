
<template>
  <div>
    <Navbar />

    <main class="container">

      <section class="hero">
        <div class="hero-content">
          <span class="tag">LOST & FOUND PLATFORM</span>

          <h1>
            Kehilangan Sesuatu?
            <span>Kami Bantu Temukan.</span>
          </h1>

          <p>
            Platform pencarian barang hilang dan ditemukan.
            Temukan barangmu kembali dengan lebih mudah.
          </p>

          <div class="hero-buttons">
            <RouterLink to="/lost" class="btn-primary">
              Cari Barang
            </RouterLink>

            <RouterLink to="/report" class="btn-secondary">
              Laporkan Barang
            </RouterLink>
          </div>
        </div>

        <div class="hero-illustration">
          🔍
          <span>📦</span>
        </div>
      </section>

      <section class="stats">
        <div>
          <h2>120+</h2>
          <p>Total Laporan</p>
        </div>

        <div>
          <h2>75+</h2>
          <p>Barang Ditemukan</p>
        </div>

        <div>
          <h2>45+</h2>
          <p>Barang Dikembalikan</p>
        </div>
      </section>

      <section class="items-section">
        <div class="section-heading">
          <div>
            <h2>Laporan Terbaru</h2>
            <p>Informasi barang hilang dan ditemukan</p>
          </div>

          <RouterLink to="/lost">
            Lihat Semua →
          </RouterLink>
        </div>

        <div class="item-grid">
          <ItemCard
            v-for="item in items"
            :key="item.id"
            :item="item"
          />
        </div>
      </section>

    </main>

    <footer>
      <p>© 2026 FindIt - Lost and Found Platform</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import Navbar from '../components/Navbar.vue'
import ItemCard from '../components/ItemCard.vue'

interface Item {
  id: number
  name: string
  location: string
  date: string
  type: 'lost' | 'found'
}

const items: Item[] = [
  {
    id: 1,
    name: 'Dompet Hitam',
    location: 'Area Parkir Kampus',
    date: '1 Desember 2026',
    type: 'lost'
  },
  {
    id: 2,
    name: 'Botol Minum',
    location: 'Perpustakaan',
    date: '2 Desember 2026',
    type: 'found'
  },
  {
    id: 3,
    name: 'Earphone Wireless',
    location: 'Ruang Kelas',
    date: '2 Desember 2026',
    type: 'lost'
  }
]
</script>