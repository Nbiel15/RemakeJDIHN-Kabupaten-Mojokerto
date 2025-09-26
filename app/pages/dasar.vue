<template>

  <Bannerin>
    <template #content>
      <h1 class="text-4xl font-bold">Dasar Hukum JDIH</h1>
      <p class="mt-3 text-lg">Kumpulan regulasi dan peraturan yang menjadi pedoman</p>
    </template>
  </Bannerin>


    <section>

        <div >
            <h2 class="text-4xl md:text-3xl font-bold text-center mt-20 mb-5 text-black  ">
                Dasar Hukum JDIH Kabupaten Mojokerto
            </h2>
        </div>

        <div class="max-w-7xl mx-auto px-6 py-16 mt-10 mb-10">
            <a href="">
      <div class="p-4 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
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
      />
    </div>
    </a>
        </div>
    </section>
 
</template>



<script setup>
import { onMounted } from 'vue'
import Card from '~/components/card.vue'








const query = ref({
  judul: "",
  dokumen: "",
  tahun: "",
  nomor: ""
})


const allData = ref([
  {
    title: "Peraturan Pemerintah No. 12 Tahun 2020",
    category: "perda",
    views: 100,
    downloads: 20,
    date: "2020",
    nomor: "12",
    link: "/pdfs/peraturan1.pdf"
  },
  {
    title: "Keputusan Menteri Kominfo Tahun 2022",
    category: "keputusan",
    views: 50,
    downloads: 10,
    date: "2022",
    nomor: "15",
    link: "/pdfs/peraturan2.pdf"
  },
  {
    title: "Peraturan Bupati Sidoarjo Tahun 2021",
    category: "perbup",
    views: 70,
    downloads: 15,
    date: "2021",
    nomor: "33",
    link: "/pdfs/peraturan3.pdf"
  },
  {
    title: "Peraturan Pemerintah No. 12 Tahun 2020",
    category: "perda",
    views: 100,
    downloads: 20,
    date: "2020",
    nomor: "12",
    link: "/pdfs/peraturan1.pdf"
  },
  {
    title: "Keputusan Menteri Kominfo Tahun 2022",
    category: "keputusan",
    views: 50,
    downloads: 10,
    date: "2022",
    nomor: "15",
    link: "/pdfs/peraturan2.pdf"
  },
  {
    title: "Peraturan Bupati Sidoarjo Tahun 2021",
    category: "perbup",
    views: 70,
    downloads: 15,
    date: "2021",
    nomor: "33",
    link: "/pdfs/peraturan3.pdf"
  }
])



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

function handleSearch(payload) {
  query.value = payload
}


</script>