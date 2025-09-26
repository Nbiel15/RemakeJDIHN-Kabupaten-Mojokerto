<template>
  <Bannerin>
    <template #content>
      <h1 class="text-4xl font-bold">Galeri JDIHN</h1>
      <p class="mt-3 text-lg">
        Menyajikan dokumentasi kegiatan, publikasi, dan peresmian regulasi
        sebagai bentuk transparansi dan keterbukaan informasi hukum.
      </p>
    </template>
  </Bannerin>

  <section class="px-6 py-16 bg-gray-100" data-animate="slide-up">
    <div class="max-w-7xl mx-auto flex items-center justify-between mb-8">
      <h1 class="text-3xl font-extrabold text-gray-900 tracking-wide">
        GALERI <span class="font-light">JDIH</span>
      </h1>
    </div>

    <!-- grid galeri -->
    <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      <NuxtLink
        v-for="(item, index) in galeri"
        :key="index"
        :to="item.link"
        class="relative group cursor-pointer rounded-xl overflow-hidden shadow-md bg-white hover:shadow-xl transition duration-300"
      >
        <img
          :src="item.image"
          :alt="item.title"
          class="w-full h-56 object-cover transform transition duration-500 group-hover:scale-110"
        />
        <!-- overlay -->
        <div
          class="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center text-center p-4"
        >
          <h3 class="text-lg font-semibold text-white">
            {{ item.title }}
          </h3>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from "vue";

const galeri = [
  {
    title: "Sosialisasi Produk Hukum Daerah Tahun 2024",
    image: "/images/ttd.png",
    link: "/galeri/1",
  },
  {
    title: "Berita di Media Cetak",
    image: "/images/ttd.png",
    link: "/galeri/2",
  },
  {
    title: "Kegiatan Rapat Daerah",
    image: "/images/ttd.png",
    link: "/galeri/3",
  },
  {
    title: "Sosialisasi Produk Hukum Daerah Tahun 2024",
    image: "/images/ttd.png",
    link: "/galeri/1",
  },
  {
    title: "Berita di Media Cetak",
    image: "/images/ttd.png",
    link: "/galeri/2",
  },
  {
    title: "Kegiatan Rapat Daerah",
    image: "/images/ttd.png",
    link: "/galeri/3",
  },
   {
    title: "Sosialisasi Produk Hukum Daerah Tahun 2024",
    image: "/images/ttd.png",
    link: "/galeri/1",
  },
  {
    title: "Berita di Media Cetak",
    image: "/images/ttd.png",
    link: "/galeri/2",
  },
  {
    title: "Kegiatan Rapat Daerah",
    image: "/images/ttd.png",
    link: "/galeri/3",
  },
  {
    title: "Sosialisasi Produk Hukum Daerah Tahun 2024",
    image: "/images/ttd.png",
    link: "/galeri/1",
  },
  {
    title: "Berita di Media Cetak",
    image: "/images/ttd.png",
    link: "/galeri/2",
  },
  {
    title: "Kegiatan Rapat Daerah",
    image: "/images/ttd.png",
    link: "/galeri/3",
  },
   {
    title: "Sosialisasi Produk Hukum Daerah Tahun 2024",
    image: "/images/ttd.png",
    link: "/galeri/1",
  },
  {
    title: "Berita di Media Cetak",
    image: "/images/ttd.png",
    link: "/galeri/2",
  },
  {
    title: "Kegiatan Rapat Daerah",
    image: "/images/ttd.png",
    link: "/galeri/3",
  },
  {
    title: "Sosialisasi Produk Hukum Daerah Tahun 2024",
    image: "/images/ttd.png",
    link: "/galeri/1",
  },
  {
    title: "Berita di Media Cetak",
    image: "/images/ttd.png",
    link: "/galeri/2",
  },
  {
    title: "Kegiatan Rapat Daerah",
    image: "/images/ttd.png",
    link: "/galeri/3",
  },
];

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const anim = entry.target.dataset.animate;
          entry.target.classList.remove("opacity-0-transform");
          entry.target.classList.add(`animate-${anim}`);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll("[data-animate]").forEach((el) => {
    el.classList.add("opacity-0-transform");
    observer.observe(el);
  });
});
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
