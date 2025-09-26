<template>
  <div>
    <nav
      id="main-nav"
      class="h-[80px] absolute top-0 left-0 w-full transition-all duration-500 z-50 nav-transparent flex items-center justify-between px-8"
    >
      <!-- Bagian Kiri: Burger + Logo -->
      <div class="flex items-center gap-4">
        <!-- Burger Menu -->
        <button class="xl:hidden" aria-label="Menu">
          <Burger />
        </button>

        <!-- Logo -->
        <img src="/images/Jdih.png" alt="Logo JDIH" class="w-[60px] h-auto mt-2" />
        <img src="/images/logomjk.svg" alt="Logo Mojokerto Kota" class="w-[200px] h-auto" />
      </div>

      <!-- Navbar Wrapper -->
        <div class="hidden lg:flex items-center justify-between w-full mt-[10px] ml-[300px] text-white">

          <!-- Bagian Kiri: Logo + Burger -->
          
          <!-- Bagian Tengah: Menu Utama -->
          <ul class="flex gap-[35px] text-sm items-center ">
            <li class="nav-item relative">
              <NuxtLink to="/" class="nav-item">Beranda</NuxtLink>
            </li>

            <!-- Dropdown Profil -->
            <li class="relative group">
              <button class="nav-item">Profil</button>
              <ul class="absolute left-0 mt-2 w-40 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-black">
                <li><NuxtLink to="/sejarah"  class="dropdown-item">Sejarah</NuxtLink></li>
                <li><NuxtLink to="/dasar" class="dropdown-item">Dasar Hukum</NuxtLink></li>
                <li><NuxtLink to="/vism" class="dropdown-item">Visi Misi</NuxtLink></li>
                <li><NuxtLink class="dropdown-item">Struktur Organisasi</NuxtLink></li>
                <li><NuxtLink class="dropdown-item">SOP</NuxtLink></li>
              </ul>
            </li>

            <!-- Dropdown Dokumen -->
           <li class="relative group">
          <button class="nav-item">Dokumen Hukum</button>
                <ul class="flex absolute left-0 mt-2 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-black w-[400px] gap-1">
                  <li class="ml-[10px] mt-3">
                    PERATURAN PERUNDANG -UNDANGAN
                    <ul>
                      <li>
                        <NuxtLink
                          :to="{ path: '/search', query: { dokumen: 'Peraturan Daerah Kabupaten' } }"
                          class="dropdown-item"
                        >
                          Peraturan Daerah Kabupaten
                        </NuxtLink>
                      </li>
                      <li>
                        <NuxtLink
                          :to="{ path: '/search', query: { dokumen: 'Peraturan Bupati' } }"
                          class="dropdown-item"
                        >
                          Peraturan Bupati
                        </NuxtLink>
                      </li>
                      <li>
                        <NuxtLink
                          :to="{ path: '/search', query: { dokumen: 'Keputusan Bupati' } }"
                          class="dropdown-item"
                        >
                          Keputusan Bupati
                        </NuxtLink>
                      </li>
                    </ul>
                  </li>

                  <li class="mt-3">
                    ARTIKEL/MAJALAH HUKUM
                    <ul>
                      <li>
                        <NuxtLink
                          :to="{ path: '/search', query: { dokumen: 'Kliping Majalah Koran' } }"
                          class="dropdown-item"
                        >
                          Kliping Majalah Koran
                        </NuxtLink>
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>


            <!-- Menu Lain -->
            <li class="nav-item"><NuxtLink to="/berita" class="nav-item">Berita</NuxtLink></li>
            <li class="nav-item"><NuxtLink to="/gallery" class="nav-item">Galeri</NuxtLink></li>
          </ul>

          <!-- Bagian Kanan: Login -->
          
            <Buttons class="nav-item px-[15px] py-[10px] hidden xl:block"><NuxtLink to="/Login" class="nav-item">Login Admin</NuxtLink></Buttons>
          
        </div>


      <!-- Indicator -->
      <div
        id="nav-indicator"
        class="absolute -bottom-[-55px] w-3 h-3 border-b-2 border-r-2 border-white rotate-45 opacity-0 transition-all duration-300"
      ></div>
    </nav>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount } from 'vue'

onMounted(() => {
  const links = document.querySelectorAll(".nav-item")
  const indicator = document.getElementById("nav-indicator")
  const navbar = document.querySelector("#main-nav")
  let lastScrollY = window.scrollY

  // Hover indicator
  if (links.length && indicator) {
    links.forEach(link => {
      link.addEventListener("mouseenter", () => {
        const rect = link.getBoundingClientRect()
        const navRect = link.closest("nav").getBoundingClientRect()
        indicator.style.left = `${rect.left - navRect.left + rect.width / 2 - 6}px`
        indicator.style.opacity = "1"
      })
      link.addEventListener("mouseleave", () => {
        indicator.style.opacity = "0"
      })
    })
  }

  // Scroll effect
  const handleScroll = () => {
    const currentScroll = window.scrollY

    if (currentScroll > lastScrollY) {
      // Scroll down → navbar muncul dengan background
      navbar.classList.add("nav-solid", "fixed", "top-0")
      navbar.classList.remove("nav-transparent", "absolute")
    } else {
      // Scroll up → hilangkan background jika kembali ke atas
      if (currentScroll <= 50) {
        navbar.classList.add("nav-transparent", "absolute")
        navbar.classList.remove("nav-solid", "fixed")
      }
    }

    lastScrollY = currentScroll
  }

  window.addEventListener("scroll", handleScroll)
  handleScroll()

  onBeforeUnmount(() => {
    window.removeEventListener("scroll", handleScroll)
  })
})
</script>

<style scoped>
.nav-item {
  @apply cursor-pointer hover:text-gray-300 transition-colors duration-200;
}
.dropdown-item {
  @apply block px-4 py-2 hover:bg-gray-100 cursor-pointer;
}

/* Transparan saat di banner */
.nav-transparent {
  background-color: transparent !important;
  background-image: none !important;
  opacity: 1;
  transform: translateY(-5px);
  transition: background-color 1.5s ease, background-image 1.5s ease, transform 1.4s ease;
}

/* Solid saat scroll */
.nav-solid {
  background-image: url('/images/BgNavBlue.png') !important;
  background-size: cover;
  background-position: center;
  opacity: 1;
  transform: translateY(0);
  transition: background-color 1.5s ease, background-image 1.5s ease, transform 1.4s ease;
}
</style>
