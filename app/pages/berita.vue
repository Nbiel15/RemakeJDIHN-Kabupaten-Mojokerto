<template>

  <Bannerin>
    <template #content>
      <h1 class="text-4xl font-bold">Berita JDIH</h1>
      <p class="mt-3 text-lg">Menjadi pemerintahan yang transparan, adil, dan inovatif bagi masyarakat Mojokerto.</p>
    </template>
  </Bannerin>

  <section class="px-6 py-16 bg-gray-100" data-animate="slide-up">
    <div class="max-w-7xl mx-auto flex items-center justify-between mb-8">
      <h1 class="text-3xl font-extrabold text-gray-900 tracking-wide">
        BERITA <span class="font-light">TERBARU</span>
      </h1>
    </div>

    <!-- grid berita -->
    <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      <NuxtLink
        v-for="(item, index) in berita"
        :key="index"
        :to="`/detail/${item.slug}`"
        class="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden flex flex-col group"
      >
        <div class="relative">
          <img :src="item.image" alt="News Image" class="w-full h-52 object-cover" />
          <span class="absolute bottom-2 right-2 bg-cyan-600 text-white text-xs px-2 py-1 rounded-md shadow">
            {{ item.date }}
          </span>
        </div>
        <div class="p-4 flex flex-col flex-grow">
          <h2
            class="font-semibold text-lg text-gray-900 line-clamp-2 mb-2 group-hover:text-cyan-600 transition"
          >
            {{ item.title }}
          </h2>
          <p class="text-sm text-gray-600 line-clamp-3">
            {{ item.description }}
          </p>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup>

import { onMounted } from 'vue';

const berita = [
  {
    slug: "peresmian-gedung-diskominfo",
    title: "Peresmian Gedung Baru Diskominfo",
    date: "28 Agustus 2025",
    image: "/images/ttd.png",
    description: "Gedung baru Diskominfo resmi dibuka dengan fasilitas modern untuk mendukung layanan publik."
  },
  {
    slug: "rapat-smart-city",
    title: "Rapat Koordinasi Smart City Mojokerto",
    date: "20 Agustus 2025",
    image: "/images/ttd.png",
    description: "Rapat koordinasi membahas pengembangan Mojokerto sebagai Smart City dengan berbagai inovasi digital."
  },
  {
    slug: "pelatihan-umkm-digital",
    title: "Pelatihan Digital untuk UMKM",
    date: "15 Agustus 2025",
    image: "/images/ttd.png",
    description: "UMKM Mojokerto mendapatkan pelatihan transformasi digital untuk meningkatkan daya saing bisnis."
  },
  {
    slug: "peresmian-gedung-diskominfo",
    title: "Peresmian Gedung Baru Diskominfo",
    date: "28 Agustus 2025",
    image: "/images/ttd.png",
    description: "Gedung baru Diskominfo resmi dibuka dengan fasilitas modern untuk mendukung layanan publik."
  },
  {
    slug: "rapat-smart-city",
    title: "Rapat Koordinasi Smart City Mojokerto",
    date: "20 Agustus 2025",
    image: "/images/ttd.png",
    description: "Rapat koordinasi membahas pengembangan Mojokerto sebagai Smart City dengan berbagai inovasi digital."
  },
  {
    slug: "pelatihan-umkm-digital",
    title: "Pelatihan Digital untuk UMKM",
    date: "15 Agustus 2025",
    image: "/images/ttd.png",
    description: "UMKM Mojokerto mendapatkan pelatihan transformasi digital untuk meningkatkan daya saing bisnis."
  },
   {
    slug: "peresmian-gedung-diskominfo",
    title: "Peresmian Gedung Baru Diskominfo",
    date: "28 Agustus 2025",
    image: "/images/ttd.png",
    description: "Gedung baru Diskominfo resmi dibuka dengan fasilitas modern untuk mendukung layanan publik."
  },
  {
    slug: "rapat-smart-city",
    title: "Rapat Koordinasi Smart City Mojokerto",
    date: "20 Agustus 2025",
    image: "/images/ttd.png",
    description: "Rapat koordinasi membahas pengembangan Mojokerto sebagai Smart City dengan berbagai inovasi digital."
  },
  {
    slug: "pelatihan-umkm-digital",
    title: "Pelatihan Digital untuk UMKM",
    date: "15 Agustus 2025",
    image: "/images/ttd.png",
    description: "UMKM Mojokerto mendapatkan pelatihan transformasi digital untuk meningkatkan daya saing bisnis."
  },
   {
    slug: "peresmian-gedung-diskominfo",
    title: "Peresmian Gedung Baru Diskominfo",
    date: "28 Agustus 2025",
    image: "/images/ttd.png",
    description: "Gedung baru Diskominfo resmi dibuka dengan fasilitas modern untuk mendukung layanan publik."
  },
  {
    slug: "rapat-smart-city",
    title: "Rapat Koordinasi Smart City Mojokerto",
    date: "20 Agustus 2025",
    image: "/images/ttd.png",
    description: "Rapat koordinasi membahas pengembangan Mojokerto sebagai Smart City dengan berbagai inovasi digital."
  },
  {
    slug: "pelatihan-umkm-digital",
    title: "Pelatihan Digital untuk UMKM",
    date: "15 Agustus 2025",
    image: "/images/ttd.png",
    description: "UMKM Mojokerto mendapatkan pelatihan transformasi digital untuk meningkatkan daya saing bisnis."
  }
]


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