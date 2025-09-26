<template>

  <Bannerin>
    <template #content>
      <h1 class="text-4xl font-bold">Pencarian Dokumen JDIH</h1>
      <p class="mt-3 text-lg">Pusat Pnecarian Produk Hukum Kabupaten Mojokerto</p>
    </template>
  </Bannerin>

  <section class="px-6 py-16 bg-white">
    
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-extrabold text-gray-900 mb-4">
        {{ berita?.title }}
      </h1>
      <p class="text-sm text-gray-500 mb-6">{{ berita?.date }}</p>
      <img :src="berita?.image" alt="Detail Image" class="w-full rounded-xl mb-6 shadow" />
      <p class="text-gray-700 leading-relaxed">
        {{ berita?.content }}
      </p>
    </div>
     <div class="flex justify-center mt-10">
        <a href="/berita" class="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-blue-600 border border-blue-600 transition duration-300 hover:bg-blue-600 hover:text-white hover:shadow-lg">
         Lihat Berita Lainnya
         </a>
      </div>
  </section>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

// dummy data
const allBerita = [
  {
    slug: "peresmian-gedung-diskominfo",
    title: "Peresmian Gedung Baru Diskominfo",
    date: "28 Agustus 2025",
    image: "/images/ttd.png",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum. here are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc."
  },
  {
    slug: "rapat-smart-city",
    title: "Rapat Koordinasi Smart City Mojokerto",
    date: "20 Agustus 2025",
    image: "/images/ttd.png",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum. here are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc."
  },
  {
    slug: "pelatihan-umkm-digital",
    title: "Pelatihan Digital untuk UMKM",
    date: "15 Agustus 2025",
    image: "/images/ttd.png",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum. here are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc."
  }
]

const berita = allBerita.find((b) => b.slug === route.params.slug)
</script>
