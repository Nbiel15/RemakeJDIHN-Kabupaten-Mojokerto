<template>

  <Bannerin>
  <template #content>
    <h1 class="text-4xl font-bold">Visi & Misi</h1>
    <p class="mt-3 text-lg">Menjadi pemerintahan yang transparan, adil, dan inovatif bagi masyarakat Mojokerto.</p>
  </template>

  <template #icons>
    <i class="fas fa-bullseye"></i>
    <i class="fas fa-lightbulb"></i>
    <i class="fas fa-star"></i>
  </template>

</Bannerin>


  <section class="bg-gray-100 py-16" data-animate="slide-up">
    <div class="max-w-6xl mx-auto px-6">
      <!-- Judul -->
      <h2 class="text-3xl font-bold text-center text-gray-800 mb-6">
        Visi & Misi
      </h2>
      <p class="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
        Jaringan Dokumentasi dan Informasi Hukum Nasional (JDIHN) merupakan wadah pendayagunaan bersama atas dokumen hukum secara tertib, terpadu, dan berkesinambungan serta sarana pemberian pelayanan informasi hukum secara lengkap, akurat, mudah, dan cepat.
      </p>

   
      <div class="bg-gradient-to-r from-blue-900 to-sky-500 text-white shadow-xl rounded-3xl p-8 mb-8 transform transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
        <h3 class="text-2xl font-semibold mb-4 text-center">Visi</h3>
        <p class="text-center text-lg">
          Masyarakat memperoleh kepastian hukum.
        </p>
      </div>

      
      <div class="bg-gradient-to-r from-sky-500 to-blue-900 text-white shadow-xl rounded-3xl p-8 transform transition duration-500 hover:-translate-y-2 hover:shadow-2xl" >
        <h3 class="text-2xl font-semibold mb-4 text-center">Misi</h3>
        <p class="text-center text-lg">
          Mewujudkan peraturan Perundang-Undangan yang berkualitas.
        </p>
      </div>
    </div>
  </section>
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

<script setup>

import { onMounted } from 'vue'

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

