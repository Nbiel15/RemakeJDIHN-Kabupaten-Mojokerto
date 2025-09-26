<script setup>
const props = defineProps({
  image: String,
  title: String,
  link: String,
})
</script>

<template>
  <a :href="link" class="group block relative rounded-xl overflow-hidden shadow-md">
    <!-- Gambar -->
    <img
      :src="image"
      alt="galeri"
      class="w-full h-64 object-cover transform transition duration-500 group-hover:scale-110"
    />

    <!-- Overlay judul saat hover -->
    <div
      class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center"
    >
      <h2 class="text-white text-lg font-semibold text-center px-4">
        {{ title }}
      </h2>
    </div>
  </a>
</template>
