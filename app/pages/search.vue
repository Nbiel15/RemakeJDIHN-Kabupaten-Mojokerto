<script setup>
import { onMounted, ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import Card from '~/components/card.vue'
import Searchbar from '~/components/searchbar.vue'

const route = useRoute()

const query = ref({
  judul: "",
  dokumen: "",
  tahun: "",
  nomor: ""
})

const allData = ref([
  {
    title: "Peraturan Daerah Kabupaten No. 12 Tahun 2020",
    category: "Peraturan Daerah Kabupaten",
    views: 100,
    downloads: 20,
    date: "2020",
    nomor: "12",
    link: "/pdfs/peraturan1.pdf"
  },
  {
    title: "Keputusan Bupati No. 15 Tahun 2022",
    category: "Keputusan Bupati",
    views: 50,
    downloads: 10,
    date: "2022",
    nomor: "15",
    link: "/pdfs/peraturan2.pdf"
  },
  {
    title: "Peraturan Bupati Sidoarjo No. 33 Tahun 2021",
    category: "Peraturan Bupati",
    views: 70,
    downloads: 15,
    date: "2021",
    nomor: "33",
    link: "/pdfs/peraturan3.pdf"
  },
  {
    title: "Kliping Majalah Koran Edisi Januari 2023",
    category: "Kliping Majalah Koran",
    views: 30,
    downloads: 5,
    date: "2023",
    nomor: "01",
    link: "/pdfs/kliping1.pdf"
  },
  {
    title: "Peraturan Daerah Kabupaten No. 05 Tahun 2019",
    category: "Peraturan Daerah Kabupaten",
    views: 120,
    downloads: 40,
    date: "2019",
    nomor: "05",
    link: "/pdfs/peraturan4.pdf"
  },
  {
    title: "Keputusan Bupati No. 08 Tahun 2020",
    category: "Keputusan Bupati",
    views: 45,
    downloads: 12,
    date: "2020",
    nomor: "08",
    link: "/pdfs/peraturan5.pdf"
  },
  {
    title: "Peraturan Bupati No. 27 Tahun 2018",
    category: "Peraturan Bupati",
    views: 90,
    downloads: 25,
    date: "2018",
    nomor: "27",
    link: "/pdfs/peraturan6.pdf"
  },
  {
    title: "Kliping Majalah Koran Edisi Februari 2021",
    category: "Kliping Majalah Koran",
    views: 25,
    downloads: 3,
    date: "2021",
    nomor: "02",
    link: "/pdfs/kliping2.pdf"
  },
  {
    title: "Peraturan Daerah Kabupaten No. 10 Tahun 2017",
    category: "Peraturan Daerah Kabupaten",
    views: 150,
    downloads: 60,
    date: "2017",
    nomor: "10",
    link: "/pdfs/peraturan7.pdf"
  },
  {
    title: "Keputusan Bupati No. 21 Tahun 2019",
    category: "Keputusan Bupati",
    views: 38,
    downloads: 9,
    date: "2019",
    nomor: "21",
    link: "/pdfs/peraturan8.pdf"
  },
  {
    title: "Peraturan Bupati No. 11 Tahun 2022",
    category: "Peraturan Bupati",
    views: 65,
    downloads: 18,
    date: "2022",
    nomor: "11",
    link: "/pdfs/peraturan9.pdf"
  },
  {
    title: "Kliping Majalah Koran Edisi Maret 2020",
    category: "Kliping Majalah Koran",
    views: 40,
    downloads: 6,
    date: "2020",
    nomor: "03",
    link: "/pdfs/kliping3.pdf"
  },
  {
    title: "Peraturan Daerah Kabupaten No. 07 Tahun 2021",
    category: "Peraturan Daerah Kabupaten",
    views: 110,
    downloads: 30,
    date: "2021",
    nomor: "07",
    link: "/pdfs/peraturan10.pdf"
  },
  {
    title: "Keputusan Bupati No. 04 Tahun 2018",
    category: "Keputusan Bupati",
    views: 28,
    downloads: 7,
    date: "2018",
    nomor: "04",
    link: "/pdfs/peraturan11.pdf"
  },
  {
    title: "Peraturan Bupati No. 19 Tahun 2020",
    category: "Peraturan Bupati",
    views: 75,
    downloads: 22,
    date: "2020",
    nomor: "19",
    link: "/pdfs/peraturan12.pdf"
  },
  {
    title: "Kliping Majalah Koran Edisi April 2022",
    category: "Kliping Majalah Koran",
    views: 20,
    downloads: 4,
    date: "2022",
    nomor: "04",
    link: "/pdfs/kliping4.pdf"
  },
  {
    title: "Peraturan Daerah Kabupaten No. 02 Tahun 2016",
    category: "Peraturan Daerah Kabupaten",
    views: 95,
    downloads: 35,
    date: "2016",
    nomor: "02",
    link: "/pdfs/peraturan13.pdf"
  },
  {
    title: "Keputusan Bupati No. 12 Tahun 2023",
    category: "Keputusan Bupati",
    views: 55,
    downloads: 11,
    date: "2023",
    nomor: "12",
    link: "/pdfs/peraturan14.pdf"
  },
  {
    title: "Peraturan Bupati No. 06 Tahun 2019",
    category: "Peraturan Bupati",
    views: 82,
    downloads: 19,
    date: "2019",
    nomor: "06",
    link: "/pdfs/peraturan15.pdf"
  },
  {
    title: "Kliping Majalah Koran Edisi Mei 2019",
    category: "Kliping Majalah Koran",
    views: 18,
    downloads: 2,
    date: "2019",
    nomor: "05",
    link: "/pdfs/kliping5.pdf"
  }
]);


// Filter data sesuai query
const filteredData = computed(() => {
  return allData.value.filter(item => {
    const matchJudul = query.value.judul
      ? item.title.toLowerCase().includes(query.value.judul.toLowerCase())
      : true
    const matchDokumen = query.value.dokumen
      ? item.category === query.value.dokumen
      : true
    const matchTahun = query.value.tahun
      ? item.date === query.value.tahun.toString()
      : true
    const matchNomor = query.value.nomor
      ? item.nomor === query.value.nomor.toString()
      : true
    return matchJudul && matchDokumen && matchTahun && matchNomor
  })
})

// Update query dari route
watch(
  () => route.query,
  (newQuery) => {
    query.value = {
      judul: newQuery.judul || "",
      dokumen: newQuery.dokumen || "",
      tahun: newQuery.tahun || "",
      nomor: newQuery.nomor || ""
    }
  },
  { immediate: true }
)

// IntersectionObserver
onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const anim = entry.target.dataset.animate
        entry.target.classList.remove('opacity-0-transform')
        entry.target.classList.add(`animate-${anim}`)
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.2 })

  document.querySelectorAll('[data-animate]').forEach((el) => {
    el.classList.add('opacity-0-transform') // kasih state awal
    observer.observe(el)
  })
})
</script>

<template>
  <Bannerin>
    <template #content>
      <h1 class="text-4xl font-bold">Pencarian Dokumen JDIH</h1>
      <p class="mt-3 text-lg">Pusat Pnecarian Produk Hukum Kabupaten Mojokerto</p>
    </template>
  </Bannerin>

  <main data-animate="slide-up">
    <div>
      <h1
        class="text-center text-3xl font-bold mt-20 text-black"
        data-animate="slide-up"
      >
        Pencarian Dokumen Peraturan Hukum
      </h1>
    </div>

    <section class="max-w-7xl mx-auto px-6 py-16 mt-10">
      <div class="mb-[100px] px-3 md:px-12 lg:px-0 text-black">
        <Searchbar @search="q => (query = q)" />
        <div v-if="filteredData.length === 0" class="text-center text-gray-500 mt-6">
          Tidak ada dokumen ditemukan
        </div>
      </div>

      <div
        class="p-4 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10"
      >
        <Card
          v-for="(item, i) in filteredData"
          :key="i"
          :title="item.title"
          :category="item.category"
          :views="item.views"
          :downloads="item.downloads"
          :date="item.date"
          :link="item.link"
          :nomor="item.nomor"
          data-animate="slide-up"
        />
      </div>
    </section>
  </main>
</template>

<style>

@tailwind utilities;

@layer utilities {
 

  @keyframes slideUp {
    0% {
      transform: translateY(150px);
      opacity: 0;
    }
    100% {
      transform: translateY(0);
      opacity: 1;
    }
  }


  .animate-slide-up {
    animation: slideUp 1s ease-out forwards;
  }

  .opacity-0-transform {
    opacity: 0;
    transform: translateY(20px);
  }
}
</style>
