<template>
  <Banner />
  <Main>
    
    
    <section
      class="flex flex-col-reverse lg:flex-row justify-between items-center 
             mt-[100px]  lg:mt-[100px] overflow-hidden px-6 md:px-12 lg:px-0 "
    >
    

      <!-- Kolom kiri -->
      <div id="Baca"
        class="lg:max-w-[600px] lg:ml-[50px] xl:ml-[150px] opacity-0-transform text-center lg:text-left"
        data-animate="slide-left"
      >
        <p class="text-black opacity-[70%] text-sm md:text-base">
          Selamat datang di Jaringan Dokumen dan Informasi Hukum Kabupaten Mojokerto,
        </p>
        
        <h1 class="text-3xl md:text-4xl lg:text-5xl font-bold text-black mt-6 lg:mt-10 opacity-[70%]">
          JDIH
        </h1>
        <h1 class="text-xl md:text-2xl lg:text-4xl font-bold mt-3 lg:mt-5">
          <span class="flip-text hidden lg:inline-block">
            <span class="front">Kabupaten Mojokerto</span>
            <span class="back">Jaringan Dokumen Informasi Hukum</span>
          </span>
          <!-- versi mobile/tablet tanpa animasi flip -->
          <span class="lg:hidden text-[#0F172A]">Kabupaten Mojokerto</span>
        </h1>

        <div class="text-black leading-relaxed opacity-[60%] text-sm md:text-base mt-4">
          <p>
            JDIH merupakan layanan yang menyediakan berbagai peraturan, keputusan, dan dokumen hukum resmi
            untuk mendukung keterbukaan informasi publik.
          </p>
          <p class="mt-2">
            Yuk, manfaatkan layanan ini untuk mencari, membaca, dan mengunduh dokumen hukum sesuai kebutuhan
            kalian. Cukup gunakan fitur pencarian yang telah disediakan di website ini untuk menemukan dokumen
            hukum secara cepat dan mudah.
          </p>
          <p class="mt-2">
            Jangan lupa, pastikan selalu merujuk pada dokumen resmi agar informasi yang didapat valid dan
            terpercaya. Ayo akses dan temukan dokumen hukum terbaru hanya di
            <strong>JDIH Kabupaten Mojokerto</strong>.
          </p>
        </div>

          <div class="mt-6 lg:mt-[50px] mb-[20px] flex  flex-row gap-3 sm:gap-6 justify-center sm:justify-center lg:justify-start">
            
              <buttont @click="RulesClick"  class="relative overflow-hidden bg-[#0F172F] group px-4 py-2 sm:px-6 sm:py-3  rounded text-xs sm:text-sm md:text-[15px] lg:text-base flex items-center justify-center whitespace-nowrap gap-2">
                    <!-- Background hover -->
                    <span class="absolute inset-0 bg-[#06B6D4] transition-transform  z-0 duration-300 scale-x-0 origin-left group-hover:scale-x-100"></span>

                    <!-- Content -->
                    <span class="relative z-10 flex items-center justify-center gap-2 group-hover:text-white">
                      <i class="fas fa-gavel"></i>
                      Peraturan Terbaru
                    </span>
             </buttont>


            <buttont
              @click="BeritaClick"
              class="relative overflow-hidden bg-[#06B6D4] group px-5 py-2 sm:px-6 sm:py-3 rounded text-xs sm:text-sm md:text-base flex items-center justify-center"
            >
              <span
                class="absolute inset-0 bg-[#0F172A] transition-transform z-0 duration-300 scale-x-0 origin-left group-hover:scale-x-100"
              ></span>
              <span
                class="relative z-10 flex items-center gap-2 justify-center group-hover:text-white"
              >
                <i class="fas fa-bullhorn"></i>
                Berita Terbaru
              </span>
            </buttont>
          </div>

      </div>



      <!-- Kolom kanan -->
      <div
        class=" opacity-0-transform xl:mr-[150px]  flex justify-center mb-10 lg:mb-0"
        data-animate="slide-left"
      >
        <img src="/images/Section1IMG.png" alt="" class="w-[250px] md:w-[300px] lg:w-[300px] xl:w-[400px] h-auto" />
      </div>
    </section>

   
   
   
  

    <!-- Statistik -->
    <div class="w-full text-center py-12 text-black px-6 md:px-12 lg:px-[150px] mt-[50px] bg-gray-100" data-animate="slide-right">
      <h2 class="text-xl md:text-2xl font-semibold tracking-wide mb-10">
        STATISTIK JUMLAH <span class="font-bold">DOKUMEN</span>
      </h2>

      <div class="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 mt-[40px] lg:mt-[80px]">
        <div class="flex flex-col items-center">
          <div class="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center rounded-full bg-[#03A9F5] text-white">
            <h3 class="text-2xl md:text-3xl font-bold">96</h3>
          </div>
          <p class="uppercase text-gray-500 mt-4 md:mt-6 text-sm md:text-base">Peraturan Daerah</p>
        </div>
        <div class="flex flex-col items-center">
          <div class="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center rounded-full bg-[#41526B] text-white">
            <h3 class="text-2xl md:text-3xl font-bold">346</h3>
          </div>
          <p class="uppercase text-gray-500 mt-4 md:mt-6 text-sm md:text-base">Peraturan Bupati</p>
        </div>
        <div class="flex flex-col items-center">
          <div class="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center rounded-full bg-[#9556F5] text-white">
            <h3 class="text-2xl md:text-3xl font-bold">4</h3>
          </div>
          <p class="uppercase text-gray-500 mt-4 md:mt-6 text-sm md:text-base">Keputusan Bupati</p>
        </div>
        <div class="flex flex-col items-center">
          <div class="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center rounded-full bg-[#F021B6] text-white">
            <h3 class="text-2xl md:text-3xl font-bold">0</h3>
          </div>
          <p class="uppercase text-gray-500 mt-4 md:mt-6 text-sm md:text-base">Peraturan Desa</p>
        </div>
      </div>

     

      <!-- Button Link Portal -->
      <div class="flex items-center justify-center mb-10 mt-10">
        <div class="flex items-center w-full max-w-xl md:max-w-4xl">
          <div class="flex-1 border-t"></div>
          <button
            class="px-4 md:px-6 py-2 border rounded-full hover:bg-gray-100 transition font-medium mx-2 md:mx-4 bg-white text-sm md:text-base"
          >
            LINK PORTAL
          </button>
          <div class="flex-1 border-t"></div>
        </div>
      </div>

      <!-- Logo Portal -->
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8 items-center justify-center">
        <a href="" class="flex flex-col items-center">
          <img src="/images/jdih.png" alt="Logo" class="w-20 md:w-[150px] h-auto object-contain" />
          <p class="mt-3 md:mt-5 font-medium text-sm md:text-base">JDIH Nasional</p>
        </a>
        <a href="" class="flex flex-col items-center">
          <img src="/images/jdih.png" alt="Logo" class="w-20 md:w-[150px] h-auto object-contain" />
          <p class="mt-3 md:mt-5 font-medium text-sm md:text-base">JDIH Kemendagri</p>
        </a>
        <a href="" class="flex flex-col items-center">
          <img src="/images/jdih.png" alt="Logo" class="w-20 md:w-[150px] h-auto object-contain" />
          <p class="mt-3 md:mt-5 font-medium text-sm md:text-base">Website Prov. Jatim</p>
        </a>
        <a href="" class="flex flex-col items-center">
          <img src="/images/jdih.png" alt="Logo" class="w-20 md:w-[150px] h-auto object-contain" />
          <p class="mt-3 md:mt-5 font-medium text-sm md:text-base">Website MojokertoKab</p>
        </a>
        <a href="" class="flex flex-col items-center">
          <img src="/images/jdih.png" alt="Logo" class="w-20 md:w-[150px] h-auto object-contain" />
          <p class="mt-3 md:mt-5 font-medium text-sm md:text-base">Website Bagian Hukum</p>
        </a>
      </div>
    </div>

    <!-- Peraturan -->
   
    <section id="Peraturan" class="max-w-7xl mx-auto px-6 py-16 mt-10" data-animate="slide-left">
  <div class="flex items-center justify-between mb-8">
    <h1 class="text-3xl font-extrabold text-black tracking-wide">
      Peraturan <span class="font-light">TERBARU</span>
    </h1>
    <NuxtLink
      to="/search"
      class="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-blue-600 border border-blue-600 transition duration-300 hover:bg-blue-600 hover:text-white hover:shadow-lg"
    >
      Lihat Semua Peraturan →
    </NuxtLink>
  </div>

  <div class="p-4 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
    <Card
      v-for="(item, i) in filteredData.slice(0, 6)"
      :key="i"
      :title="item.title"
      :category="item.category"
      :views="item.views"
      :downloads="item.downloads"
      :date="item.date"
      :link="item.link"
      :nomor="item.nomor"
    />
  </div>
</section>


    <!-- Berita -->

    <div id="Berita"></div>

  <section class="px-6 py-16 bg-gray-100" data-animate="slide-up">
  
  <div class="max-w-7xl mx-auto flex items-center justify-between mb-8">
    <h1 class="text-3xl font-extrabold text-gray-900 tracking-wide">
      BERITA <span class="font-light">TERBARU</span>
    </h1>
    <a href="/berita"class="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-blue-600 border border-blue-600 transition duration-300 hover:bg-blue-600 hover:text-white hover:shadow-lg" >
      Lihat Semua Berita →
    </a>
  </div>

  
  <div class="relative">
    <div
      class="flex gap-6 overflow-x-auto pb-6 scroll-smooth"
      style="scrollbar-width: thin; scrollbar-color: #cbd5e1 transparent;"
    >
      <NuxtLink
        v-for="(item, index) in berita"
        :key="index"
        :to="`/detail/${item.slug}`"
        class="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 flex-shrink-0 w-[320px] overflow-hidden"
      >
        <!-- Gambar -->
        <img
          :src="item.image"
          alt="News Image"
          class="w-full h-44 object-cover"
        />

        <!-- Isi -->
        <div class="p-4 flex flex-col">
          <p class="text-xs text-gray-500 mb-2">{{ item.date }}</p>
          <h2 class="font-semibold text-lg text-gray-900 line-clamp-2 mb-2">
            {{ item.title }}
          </h2>
          <p class="text-sm text-gray-600 line-clamp-3">
            {{ item.description }}
          </p>
        </div>
      </NuxtLink>
    </div>

   
    <div class="absolute right-0 top-0 bottom-0 bg-gradient-to-l from-gray-100 w-16 flex items-center justify-end pr-2 pointer-events-none">
      <i class="fas fa-chevron-right text-gray-300 animate-pulse"></i>
    </div>
  </div>
</section>

      <!-- Galeri -->

  <section class="max-w-7xl mx-auto px-6 py-16" data-animate="slide-up">
  
  <div class="flex items-center justify-between mb-8">
    <h1 class="text-3xl font-extrabold text-black tracking-wide">
      GALERI <span class="font-light">JDIH</span> 
    </h1>
    <a
      href="/berita"
      class="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-blue-600 border border-blue-600 transition duration-300 hover:bg-blue-600 hover:text-white hover:shadow-lg"
    >
      Lihat Selengkapnya →
    </a>
  </div>

  <!-- Scroll Container -->
  <div
    class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-h-[650px] overflow-y-auto pr-2"
  >
    <Galeri
      v-for="(item, index) in galeri"
      :key="index"
      :image="item.image"
      :title="item.title"
      :link="item.link"
      class="min-h-[200px]"
    />
  </div>

  <!-- Tanda scroll -->
  <div class="flex justify-center mt-4 text-gray-500 text-sm animate-bounce">
    ↓  Scroll ke bawah untuk melihat lebih banyak ↓
  </div>
</section>


     
  </Main>

  
</template>


<style>
.flip-text {
  display: inline-block;
  perspective: 1000px;
  position: relative;
  width: 700px;
  height: 60px;
}

/* styling flip text */
.front, .back {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  display: flex;
  color: #0891b2;
  
  
}

.front {
  animation: flipFront 6s infinite;
}

.back {
  transform: rotateX(180deg);
  animation: flipBack 6s infinite;
}

@keyframes flipFront {
  0%, 45% { transform: rotateX(0deg); }
  50%, 95% { transform: rotateX(180deg); }
  100% { transform: rotateX(0deg); }
}

@keyframes flipBack {
  0%, 45% { transform: rotateX(180deg); }
  50%, 95% { transform: rotateX(360deg); }
  100% { transform: rotateX(180deg); }
}

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer utilities {
  @keyframes slideLeft {
    0% {
      transform: translateX(-150px);
      opacity: 0;
    }
    100% {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideRight {
    0% {
      transform: translateX(150px);
      opacity: 0;
    }
    100% {
      transform: translateX(0);
      opacity: 1;
    }
  }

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


  .animate-slide-left {
    animation: slideLeft 1s ease-out forwards;
  }

  .animate-slide-right {
    animation: slideRight 1s ease-out forwards;
  }

  .animate-slide-up {
    animation: slideUp 1s ease-out forwards;
  }

  

  .opacity-0-transform {
    opacity: 0;
    transform: translateY(20px);
  }
}


::-webkit-scrollbar {
  height: 8px;
}
::-webkit-scrollbar-thumb {
  background-color: #cbd5e1;
  border-radius: 9999px;
}
::-webkit-scrollbar-track {
  background: transparent;
}

</style>

<script setup>
import { onMounted } from 'vue'
import Card from '~/components/card.vue'
import Berita from '~/components/Berita.vue'
import { useRouter, useRoute } from 'vue-router'
import Searchbar from '~/components/searchbar.vue'


const router = useRouter()
const route = useRoute()


// scroll function ke peraturan

async function RulesClick() {
  const isSearchPage = route.path === '/'  // atau route.name jika menggunakan named routes

  if (!isSearchPage) {
    await router.push('/')
    await nextTick()  // menunggu DOM render
  }

  const el = document.getElementById('Peraturan')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  } else {
    console.warn('Elemen dengan id="Peraturan" tidak ditemukan')
  }
}

// scroll function ke Galeri

async function BeritaClick() {
  const isSearchPage = route.path === '/'  // atau route.name jika menggunakan named routes

  if (!isSearchPage) {
    await router.push('/')
    await nextTick()  // menunggu DOM render
  }

  const el = document.getElementById('Berita')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  } else {
    console.warn('Elemen dengan id="Berita" tidak ditemukan')
  }
}



onMounted(() => {
  // --- Dropdown Tahun ---
  const tahunDropdown = document.getElementById('tahunDropdown')
  if (tahunDropdown) {
    for (let year = 2010; year <= 2025; year++) {
      const option = document.createElement('option')
      option.value = year
      option.textContent = year
      tahunDropdown.appendChild(option)
    }
  }

  // --- Intersection Observer ---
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
    observer.observe(el)
  })
})




const search = ref("")

// Filter berdasarkan search
const filtered = computed(() =>
  pdfFiles.filter(file =>
    file.title.toLowerCase().includes(search.value.toLowerCase())
  )
)



const query = ref({
  judul: "",
  dokumen: "",
  tahun: "",
  nomor: ""
})


const allData = ref([
  {
    title: "Peraturan Daerah Kabupaten No. 12 Tahun 2020",
    category: "Peraturan Daerah Kabupaten",
    views: 100,
    downloads: 20,
    date: "2020",
    nomor: "12",
    link: "/pdfs/peraturan1.pdf"
  },
  {
    title: "Keputusan Bupati No. 15 Tahun 2022",
    category: "Keputusan Bupati",
    views: 50,
    downloads: 10,
    date: "2022",
    nomor: "15",
    link: "/pdfs/peraturan2.pdf"
  },
  {
    title: "Peraturan Bupati Sidoarjo No. 33 Tahun 2021",
    category: "Peraturan Bupati",
    views: 70,
    downloads: 15,
    date: "2021",
    nomor: "33",
    link: "/pdfs/peraturan3.pdf"
  },
  {
    title: "Kliping Majalah Koran Edisi Januari 2023",
    category: "Kliping Majalah Koran",
    views: 30,
    downloads: 5,
    date: "2023",
    nomor: "01",
    link: "/pdfs/kliping1.pdf"
  },
  {
    title: "Peraturan Daerah Kabupaten No. 05 Tahun 2019",
    category: "Peraturan Daerah Kabupaten",
    views: 120,
    downloads: 40,
    date: "2019",
    nomor: "05",
    link: "/pdfs/peraturan4.pdf"
  },
  {
    title: "Keputusan Bupati No. 08 Tahun 2020",
    category: "Keputusan Bupati",
    views: 45,
    downloads: 12,
    date: "2020",
    nomor: "08",
    link: "/pdfs/peraturan5.pdf"
  },
  {
    title: "Peraturan Bupati No. 27 Tahun 2018",
    category: "Peraturan Bupati",
    views: 90,
    downloads: 25,
    date: "2018",
    nomor: "27",
    link: "/pdfs/peraturan6.pdf"
  },
  {
    title: "Kliping Majalah Koran Edisi Februari 2021",
    category: "Kliping Majalah Koran",
    views: 25,
    downloads: 3,
    date: "2021",
    nomor: "02",
    link: "/pdfs/kliping2.pdf"
  },
  {
    title: "Peraturan Daerah Kabupaten No. 10 Tahun 2017",
    category: "Peraturan Daerah Kabupaten",
    views: 150,
    downloads: 60,
    date: "2017",
    nomor: "10",
    link: "/pdfs/peraturan7.pdf"
  },
  {
    title: "Keputusan Bupati No. 21 Tahun 2019",
    category: "Keputusan Bupati",
    views: 38,
    downloads: 9,
    date: "2019",
    nomor: "21",
    link: "/pdfs/peraturan8.pdf"
  },
  {
    title: "Peraturan Bupati No. 11 Tahun 2022",
    category: "Peraturan Bupati",
    views: 65,
    downloads: 18,
    date: "2022",
    nomor: "11",
    link: "/pdfs/peraturan9.pdf"
  },
  {
    title: "Kliping Majalah Koran Edisi Maret 2020",
    category: "Kliping Majalah Koran",
    views: 40,
    downloads: 6,
    date: "2020",
    nomor: "03",
    link: "/pdfs/kliping3.pdf"
  },
  {
    title: "Peraturan Daerah Kabupaten No. 07 Tahun 2021",
    category: "Peraturan Daerah Kabupaten",
    views: 110,
    downloads: 30,
    date: "2021",
    nomor: "07",
    link: "/pdfs/peraturan10.pdf"
  },
  {
    title: "Keputusan Bupati No. 04 Tahun 2018",
    category: "Keputusan Bupati",
    views: 28,
    downloads: 7,
    date: "2018",
    nomor: "04",
    link: "/pdfs/peraturan11.pdf"
  },
  {
    title: "Peraturan Bupati No. 19 Tahun 2020",
    category: "Peraturan Bupati",
    views: 75,
    downloads: 22,
    date: "2020",
    nomor: "19",
    link: "/pdfs/peraturan12.pdf"
  },
  {
    title: "Kliping Majalah Koran Edisi April 2022",
    category: "Kliping Majalah Koran",
    views: 20,
    downloads: 4,
    date: "2022",
    nomor: "04",
    link: "/pdfs/kliping4.pdf"
  },
  {
    title: "Peraturan Daerah Kabupaten No. 02 Tahun 2016",
    category: "Peraturan Daerah Kabupaten",
    views: 95,
    downloads: 35,
    date: "2016",
    nomor: "02",
    link: "/pdfs/peraturan13.pdf"
  },
  {
    title: "Keputusan Bupati No. 12 Tahun 2023",
    category: "Keputusan Bupati",
    views: 55,
    downloads: 11,
    date: "2023",
    nomor: "12",
    link: "/pdfs/peraturan14.pdf"
  },
  {
    title: "Peraturan Bupati No. 06 Tahun 2019",
    category: "Peraturan Bupati",
    views: 82,
    downloads: 19,
    date: "2019",
    nomor: "06",
    link: "/pdfs/peraturan15.pdf"
  },
  {
    title: "Kliping Majalah Koran Edisi Mei 2019",
    category: "Kliping Majalah Koran",
    views: 18,
    downloads: 2,
    date: "2019",
    nomor: "05",
    link: "/pdfs/kliping5.pdf"
  }
]);

const berita = ([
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
])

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
  }
]

// Filter data sesuai query
const filteredData = computed(() => {
  return allData.value.filter(item => {
    const matchJudul = query.value.judul
      ? item.title.toLowerCase().includes(query.value.judul.toLowerCase())
      : true
    const matchDokumen = query.value.dokumen
      ? item.category === query.value.dokumen
      : true
    const matchTahun = query.value.tahun
      ? item.date === query.value.tahun.toString()
      : true
    const matchNomor = query.value.nomor
      ? item.nomor === query.value.nomor.toString()
      : true
    return matchJudul && matchDokumen && matchTahun && matchNomor
  })
})

function handleSearch(payload) {
  query.value = payload
}

</script>



