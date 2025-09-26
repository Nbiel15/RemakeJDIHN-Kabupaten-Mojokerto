<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#1E40AF] to-[#06B6D4] px-4 py-16"
  >
    <!-- Card Login -->
    <div
      class="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 relative mt-[130px] sm:mt-10"
      data-animate="slide-up"
    >
      <!-- Avatar -->
      <div class="absolute -top-14 left-1/2 transform -translate-x-1/2">
        <div class="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg">
          <img
            src="/images/person.png"
            alt="Admin Avatar"
            class="w-full h-full object-cover"
          />
        </div>
      </div>

      <!-- Title -->
      <div class="text-center mt-16 mb-8">
        <h1 class="text-2xl font-bold text-gray-800">Login Admin</h1>
        <p class="text-gray-500 text-sm">Sistem Informasi Produk Hukum</p>
      </div>

      <!-- Form -->
      <form class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2"
            >Email / Username</label
          >
          <input
            type="text"
            placeholder="Masukkan email atau username"
            class="w-full px-4 py-3 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2"
            >Password</label
          >
          <input
            type="password"
            placeholder="Masukkan password"
            class="w-full px-4 py-3 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-400 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#1E40AF]"
          />
        </div>

        
        <button
          type="submit"
          class="w-full py-3 rounded-lg font-semibold bg-gradient-to-r from-[#1E40AF] to-[#06B6D4] text-white shadow-lg hover:opacity-90 transition duration-300"
        >
          Masuk
        </button>
      </form>

      
      <p class="mt-6 text-xs text-gray-400 text-center">
        © 2025 JDIH Kabupaten Mojokerto. Semua Hak Dilindungi.
      </p>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";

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
