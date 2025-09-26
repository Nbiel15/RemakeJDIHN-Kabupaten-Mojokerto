<template>
  <div>
    <!-- Icon Hamburger -->
<!-- Icon Hamburger -->
<div
  class="flex flex-col gap-2 p-2 cursor-pointer z-50 relative"
  @click="toggleMenu"
>
  <template v-if="!isOpen">
    <span class="block w-8 h-[2px] bg-white transition-all duration-300"></span>
    <span class="block w-6 h-[2px] bg-white transition-all duration-300"></span>
    <span class="block w-4 h-[2px] bg-white transition-all duration-300"></span>
  </template>
</div>

    <!-- Overlay -->
    <transition name="fade">
      <teleport to="body">
        <div
          v-if="isOpen"
          class="fixed inset-0 bg-black bg-opacity-60 flex justify-between items-center z-40"
        >
          <!-- Tombol X -->
          <button
            class="absolute top-6 left-6 text-white text-2xl z-50"
            @click="toggleMenu"
          >
            ✕
          </button>

          <!-- Menu kiri -->
          <transition name="slide-left">
            <div
              v-if="isOpen"
              class="bg-gradient-to-br from-[#0F172A] to-[#1E40AF] h-full w-[1000px] lg:w-[600px] lg:h-[600px] lg:mt-[-100px]  
                     p-12 flex flex-col gap-8 text-white items-center md:items-start relative 
                     lg:rounded-[80px] lg:transform lg:rotate-[20deg] lg:ml-[-100px]"
            >
              <nav class="flex flex-col gap-6 relative mt-[100px] lg:rotate-[-20deg] lg:ml-[200px]">
                <!-- loop parent items -->
                <div
                  v-for="(item, i) in menuItems"
                  :key="i"
                  class="flex flex-col gap-2 relative"
                >
                  <!-- Parent item: jika ada children -> toggle pada key 'p-i', jika tidak -> navigasi -->
                  <div class="flex items-center gap-4 group relative cursor-pointer"  @click="item.children ? toggleKey(parentKey(i)) : navigateTo(item.link)" >
                    <div class="w-3 h-3 rounded-full border border-white bg-[#1E40AF] z-10 relative  transition-all group-hover:bg-white"
                    ></div>
                    <span class="text-lg transition-all group-hover:translate-x-2">
                      {{ item.name }}
                    </span>
                  </div>

                  <!-- submenu level 1 -->
                  <transition name="fade">
                    <div
                      v-if="isOpenKey(parentKey(i)) && item.children"
                      class="ml-8 flex flex-col gap-2 text-sm text-gray-100"
                    >
                      <div v-for="(child, j) in item.children" :key="j" class="flex flex-col">
                        <!-- Link biasa kalo gapunya childern -->
                        <a v-if="!child.children" href="#" @click.prevent="navigateTo(child.link)" class="hover:translate-x-2 transition-all" >
                          • {{ child.name }}
                        </a>

                        <!-- kalo child punya children munculkan tampilkan judul & toggle level 2 -->
                        <div v-else class="flex flex-col">
                          <div class="cursor-pointer hover:translate-x-2 transition-all" @click="toggleKey(childKey(i, j))">
                            • {{ child.name }} ✛
                          </div>

                          <!-- submenu level 2 (children dari child) -->
                          <transition name="fade">
                            <div v-if="isOpenKey(childKey(i, j))" class="ml-6 flex flex-col gap-2 text-sm text-gray-300" >
                              <a
                                v-for="(sub, k) in child.children"
                                :key="k"
                                href="#"
                                @click.prevent="navigateTo(sub.link)"
                                class="hover:translate-x-2 transition-all"
                              >
                                - {{ sub.name }}
                              </a>
                            </div>
                          </transition>
                        </div>
                      </div>
                    </div>
                  </transition>

                  <!-- garis custom -->
                  <div
                    v-if="item.lineHeight"
                    class="absolute left-[6px] top-4 w-[1px] bg-white opacity-60 -z-0"
                    :style="{ height: item.lineHeight }"
                  ></div>
                </div>
              </nav>
            </div>
          </transition>

          <!-- Menu kanan (hanya lg ke atas) -->
          <transition name="slide-right">
            <div v-if="isOpen" class="hidden lg:flex bg-gradient-to-br from-[#1E40AF] to-[#06B6D4] w-[500px] h-[500px] p-6 text-white rounded-full flex-col justify-start mt-[100px] mr-[-150px] gap-4" >
              <div class="flex flex-col gap-4 mt-[150px] ml-[100px]">
                <h2 class="text-3xl font-bold mb-2">Contact</h2>
                <p class="text-lg flex items-center gap-2">
                  <i class="fas fa-user"></i> Pemkab Mojokerto
                </p>
                <p class="text-lg flex items-center gap-2">
                  <i class="fas fa-phone"></i> +628113577890
                </p>
                <p class="text-lg flex items-center gap-2">
                  <i class="fas fa-envelope"></i> mjkkab.go.id
                </p>
              </div>
            </div>
          </transition>
        </div>
      </teleport>
    </transition>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const isOpen = ref(false);

// openMap menyimpan state terbuka per kunci (parent/child)
const openMap = reactive({});

const toggleMenu = () => {
  isOpen.value = !isOpen.value;
  // jika menutup menu, reset semua openMap
  if (!isOpen.value) {
    for (const k in openMap) delete openMap[k];
  }
};
const closeMenu = () => {
  isOpen.value = false;
  for (const k in openMap) delete openMap[k];
};

// helper untuk membuat key unik per level
const parentKey = (i) => `p-${i}`;
const childKey = (i, j) => `p-${i}-c-${j}`;

// toggle key di openMap
function toggleKey(key) {
  openMap[key] = !openMap[key];
}

// cek terbuka
function isOpenKey(key) {
  return !!openMap[key];
}

// navigasi SPA (pakai router.push) dan tutup menu
async function navigateTo(link) {
  if (!link || link === "#" || link === "") return;
  try {
    await router.push(link);
  } catch (e) {
    // ignore
  } finally {
    closeMenu();
  }
}

/* ========== DATA MENU (tidak diubah stylingnya) ========== */
const menuItems = [
  { name: "Beranda", link: "/", lineHeight: "50px" },
  {
    name: "Profil ✛",
    link: "#",
    lineHeight: "100px",
    children: [
      { name: "Sejarah", link: "/sejarah" },
      { name: "Dasar Hukum", link: "/dasar" },
      { name: "Visi Misi", link: "/vism" },
      { name: "Struktur Organisasi", link: "/struktur" },
      { name: "SOP", link: "/sop" },
    ],
  },
  {
    name: "Dokumen Hukum ✛",
    link: "#",
    lineHeight: "100px",
    children: [
     {
      name: "Peraturan Perundang - undangan",
      link: "#",
      children: [
        { 
          name: "Peraturan Daerah Kabupaten", 
          link: { path: "/search", query: { dokumen: "Peraturan Daerah Kabupaten" } } 
        },
        { 
          name: "Peraturan Bupati", 
          link: { path: "/search", query: { dokumen: "Peraturan Bupati" } } 
        },
        { 
          name: "Keputusan Bupati", 
          link: { path: "/search", query: { dokumen: "Keputusan Bupati" } } 
        },
      ],
    },
      {  name: "Artikel/Majalah",
        link: "#",
        children: [
          { name: "Kliping Majalah Koran", link: { path: "/search", query: { dokumen: "Kliping Majalah Koran" } }  },
         
        ], },
    ],
  },
  { name: "Berita", link: "/berita", lineHeight: "50px" },
  { name: "Galeri", link: "/gallery", lineHeight: null },
];
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
