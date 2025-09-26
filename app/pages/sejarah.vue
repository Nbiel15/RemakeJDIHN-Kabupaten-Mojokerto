<template>
  <Bannerin>
  <template #content >
    <h1 class="text-4xl font-bold">Sejarah Kabupaten Mojokerto</h1>
    <p class="mt-3 text-lg ">Menelusuri perjalanan panjang sejarah dan budaya yang membentuk Mojokerto.</p>
  </template>

</Bannerin>


  <section class="bg-gray-100 text-gray-800 py-20" data-animate="slide-up">
    <div class="container mx-auto px-6 max-w-6xl" data-animate="slide-up">
      
      <!-- Judul -->
      <div class="text-center mb-12 mt-[100px]">
        <h2 class="text-4xl md:text-5xl font-bold mb-10">
          Sejarah <span class="text-cyan-600">JDIH Kabupaten Mojokerto</span>
        </h2>
        <p class="text-gray-600 max-w-3xl mx-auto leading-relaxed ">
          Jaringan Dokumentasi dan Informasi Hukum (JDIH) Kabupaten Mojokerto dibentuk untuk 
          meningkatkan transparansi, keterbukaan informasi, serta aksesibilitas terhadap 
          peraturan perundang-undangan di tingkat daerah. 
          Keberadaannya merupakan amanat Peraturan Presiden Nomor 33 Tahun 2012 serta 
          Permenkumham Nomor 2 Tahun 2013.
        </p>
      </div>

    
      <div class="grid md:grid-cols-3 gap-8 mb-[200px] mt-[100px] ">
        
        
        <div class="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer border border-gray-200 " >
          <div class="text-cyan-600 text-3xl mb-4">📂</div>
          <h3 class="text-xl font-semibold mb-2">Transparansi Hukum</h3>
          <p class="text-gray-600 text-sm leading-relaxed">
            Menyediakan akses terbuka terhadap produk hukum daerah 
            seperti peraturan daerah, keputusan bupati, dan instrumen hukum lainnya.
          </p>
        </div>

        
        <div class="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer border border-gray-200">
          <div class="text-cyan-600 text-3xl mb-4">🌐</div>
          <h3 class="text-xl font-semibold mb-2">Akses Digital</h3>
          <p class="text-gray-600 text-sm leading-relaxed">
            Mengintegrasikan platform digital agar masyarakat dapat 
            mengakses dokumen hukum secara daring dengan mudah dan cepat.
          </p>
        </div>

        
        <div class="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2  transition duration-300 cursor-pointer border border-gray-200">
          <div class="text-cyan-600 text-3xl mb-4">⚖️</div>
          <h3 class="text-xl font-semibold mb-2">Good Governance</h3>
          <p class="text-gray-600 text-sm leading-relaxed">
            Mendukung tata kelola pemerintahan yang baik dengan 
            pelayanan informasi hukum yang transparan dan akuntabel.
          </p>
        </div>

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
