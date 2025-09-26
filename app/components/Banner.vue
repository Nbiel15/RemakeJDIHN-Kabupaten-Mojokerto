<template>
  <CustomCursor :active="true" />

  <link
    rel="stylesheet"
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
  >


  <div class="relative">
    <!-- Background -->
    <img
      src="/images/Bannerblue.png"
      alt="Banner"
      class="w-full h-[600px] md:h-[800px] object-cover"
    />

    <!-- Content -->
    <div
      class="absolute inset-0 flex flex-col md:flex-row items-center justify-center text-center px-4  gap-6"
    >
      <!-- Left Image -->
      <img
        src="/images/Bara.png"
        alt="Bara"
        class="hidden lg:block w-[350px] mt-[217px] xl:w-[400px] h-auto xl:mt-[133px]" 
      />

      <!-- Center Content -->
      <div class="flex flex-col items-center text-white max-w-2xl gap-4">
        <h1
          class="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gray-200 bg-clip-text text-transparent text-center"
        >
          Jaringan Dokumen dan Informasi Hukum
        </h1>
        <p class="text-lg sm:text-xl lg:text-2xl font-semibold text-center text-gray-100"> 
          Pemerintah Kabupaten Mojokerto
        </p>
        <p class="text-sm sm:text-base lg:text-lg text-gray-200 text-center">
          Akses dokumen hukum dan informasi resmi Pemerintah Kabupaten Mojokerto
          secara mudah, cepat, dan terpercaya melalui portal JDIH.
        </p>

        <!-- Buttons -->
        <div class="mt-4 flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center">
         
            <buttont
            @click="ButtonClick"
           
            class="relative overflow-hidden bg-[#06B6D4] group px-5 py-2 sm:px-6 sm:py-3 rounded text-sm md:text-base flex items-center justify-center"
          >
            <span
              class="absolute inset-0 bg-[#0F172A] transition-transform z-0 duration-300 scale-x-0 origin-left group-hover:scale-x-100"
            ></span>
            <span
              class="relative z-10 flex items-center gap-2 group-hover:text-white"
            >
              <i class="fas fa-book"></i>
              Mulai Baca
            </span>
          </buttont>
          
          

          <buttont
            @click="handleClick"
            class="relative overflow-hidden bg-[#0F172A] group px-5 py-2 sm:px-6 sm:py-3 rounded text-sm md:text-base flex items-center justify-center"
            
          >
            <span
              class="absolute inset-0 bg-[#06B6D4] transition-transform z-0 duration-300 scale-x-0 origin-left group-hover:scale-x-100"
            ></span>
            <span
              class="relative z-10 flex items-center gap-2 group-hover:text-white"
            >
              <i class="fas fa-search"></i>
              Jelajahi
            </span>
          </buttont>
        </div>
      </div>

      <!-- Right Image -->
      <img
        src="/images/Rijal.png"
        alt="Rijal"
        class="hidden lg:block w-[350px] mt-[217px] xl:w-[400px] h-auto xl:mt-[133px]"
      />

     
      
    </div>
     


   
     <div
    v-if="route.path !== '/search'"
    class="sm:mt-[-150px] absolute z-10 px-5 lg:ml-[180px] mt-[-120px] md:mt-[-180px] lg:mt-[-150px] xl:ml-[330px] opacity-[95%]"
  >
       <searchbar />
    </div>
    
    
  </div>
  
   
  
</template>

<script setup>

import { useRouter, useRoute } from 'vue-router'


const router = useRouter()
const route = useRoute()


async function ButtonClick() {
  const isSearchPage = route.path === '/'  // atau route.name jika menggunakan named routes

  if (!isSearchPage) {
    await router.push('/')
    await nextTick()  // menunggu DOM render
  }

  const el = document.getElementById('Baca')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  } else {
    console.warn('Elemen dengan id="Pencarian" tidak ditemukan')
  }
}



async function handleClick() {
  const isSearchPage = route.path === '/search'  // atau route.name jika menggunakan named routes

  if (!isSearchPage) {
    await router.push('/search')
    await nextTick()  // menunggu DOM render
  }

  const el = document.getElementById('Pencarian')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  } else {
    console.warn('Elemen dengan id="Pencarian" tidak ditemukan')
  }
}


</script>