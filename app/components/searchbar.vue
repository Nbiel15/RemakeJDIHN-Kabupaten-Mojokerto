<script setup>
import { ref, watch, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";

const judul = ref("");
const dokumen = ref("");
const tahun = ref("");
const nomor = ref("");

const router = useRouter();
const route = useRoute();

function cari() {
  const query = {
    ...(judul.value && { judul: judul.value }),
    ...(dokumen.value && { dokumen: dokumen.value }),
    ...(tahun.value && { tahun: tahun.value }),
    ...(nomor.value && { nomor: nomor.value }),
  };

  router.push({ path: "/search", query });
}


onMounted(() => {
  if (route.path === "/search") {
   
    judul.value = route.query.judul || "";
  } else {
    judul.value = route.query.judul || "";
  }

  dokumen.value = route.query.dokumen || "";
  tahun.value = route.query.tahun || "";
  nomor.value = route.query.nomor || "";
});


watch(
  () => route.query,
  (q) => {
    if (route.path === "/search") {
      
      judul.value = q.judul || "";
    } else {
      judul.value = q.judul || "";
    }

    dokumen.value = q.dokumen || "";
    tahun.value = q.tahun || "";
    nomor.value = q.nomor || "";
  },
  { immediate: true }
);
</script>

<template>
  <div
    class="flex md:flex-row md:flex-wrap lg:flex-nowrap items-center 
           rounded-full shadow-xl px-3 py-3 gap-2 max-w-6xl mx-auto bg-white text-black"
  >
    
    <input
      v-model="judul"
      type="text"
      placeholder="Masukan Judul Peraturan"
      class="w-full md:flex-1 px-3 py-2 rounded-full focus:outline-none border 
             placeholder:text-[8px] md:placeholder:text-sm"
    />

    
    <select
      v-model="dokumen"
      class="w-full md:w-auto px-3 py-2 rounded-full border text-[8px] md:text-sm"
    >
      <option value="">Pilih Dokumen</option>
      <option value="Peraturan Daerah Kabupaten">Peraturan Daerah Kabupaten</option>
      <option value="Peraturan Bupati">Peraturan Bupati</option>
      <option value="Keputusan Bupati">Keputusan Bupati</option>
      <option value="Kliping Majalah Koran">Kliping Majalah Koran</option>
    </select>

   
    <select
      v-model="tahun"
      class="w-full md:w-auto px-3 py-2 rounded-full border text-[8px] md:text-sm"
    >
      <option value="">Pilih Tahun</option>
      <option
        v-for="y in Array.from({ length: 26 }, (_, i) => 2000 + i)"
        :key="y"
        :value="y"
      >
        {{ y }}
      </option>
    </select>

   
    <input
      v-model="nomor"
      type="number"
      placeholder="Masukan Nomor Peraturan"
      class="w-full md:w-40 px-5 py-2 rounded-full focus:outline-none 
             placeholder:text-[8px] md:text-sm border"
    />

   
    <button
      @click="cari"
      class="w-full md:w-auto bg-gray-700 text-white px-5 py-2 
             rounded-full hover:bg-gray-900"
    >
      Cari
    </button>
  </div>
</template>
