<script setup>
const props = defineProps({
  title: String,
  category: String,
  views: Number,
  downloads: Number,
  date: String,
  link: String,
  nomor: Number
  
})
</script>

<template>
  <a :href="link" target="_blank" class="block">
    <div
      class="bg-gray-100 rounded-xl shadow-md hover:shadow-lg transition p-5 flex flex-col justify-between min-h-[220px] w-full"
    >
      <!-- Judul -->
      <h2 class="font-medium text-gray-800 text-base leading-relaxed mb-2 line-clamp-2">
        {{ title }}
      </h2>

      <!-- Kategori -->
      <p class="text-xs font-semibold text-blue-500 uppercase mt-[-30px] ">
        {{ category }}
      </p>

      <!-- Footer Info -->
      <div class="mb-5 ">
        <div class="flex items-center gap-4 text-gray-500 text-sm">
          <span class="flex items-center gap-1">
            <i class="fa-regular fa-eye"></i>
            {{ views }} kali dilihat
          </span>
          <span class="flex items-center gap-1">
            <i class="fa-solid fa-download"></i>
            {{ downloads }} kali diunduh
          </span>
        </div>

        <div class=" flex item-center gap-4">
          <div class="flex items-center gap-1 text-gray-500 text-sm mt-2">
          <i class="fa-regular fa-calendar"></i>
          {{ date }}
        </div>

        <div class="flex items-center gap-1 text-gray-500 text-sm mt-1">
          <i class="fa-regular fa-file"></i>
          Nomor : {{ nomor }}
        </div>


        </div>
       

        
      </div>
    </div>
  </a>
</template>
