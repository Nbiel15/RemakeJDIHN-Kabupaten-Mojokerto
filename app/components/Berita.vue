<script setup>
const props = defineProps({
  title: String,
  date: String,
  image: String,
  link: String
})
</script>

<template>
  <a :href="link" class="block">
    <div class="bg-gray-200 rounded-xl shadow-md hover:shadow-lg transition overflow-hidden flex flex-col"  >
     
      <div class="h-48 w-full overflow-hidden">
        <img
          :src="image"
          :alt="title"
          class="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      
      <div class="p-4 flex flex-col justify-between flex-grow">
        <h2 class="font-semibold text-gray-800 text-base leading-snug line-clamp-2 mb-2">
          {{ title }}
        </h2>
        <div class="text-sm text-gray-500 flex items-center gap-1">
          <i class="fa-regular fa-calendar"></i>
          {{ date }}
        </div>
      </div>
    </div>
  </a>
</template>
