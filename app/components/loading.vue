<template>
  <div v-if="loading" class="loading-overlay items-center justify-center">
    <div ref="container" class="loading-animation"></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import lottie from 'lottie-web'

const loading = ref(true)
const container = ref(null)
const router = useRouter()

onMounted(() => {
  lottie.loadAnimation({
    container: container.value,
    path: '/animation/lock.json',
    renderer: 'svg',
    loop: true,
    autoplay: true,
  })

  
  setTimeout(() => {
    loading.value = false
  }, 1500)
})


router.beforeEach((to, from, next) => {
  loading.value = true
  next()
})

router.afterEach(() => {
  setTimeout(() => {
    loading.value = false
  }, 800)
})
</script>

<style>
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}
.loading-animation {
  width: 150px;
  height: 150px;
}
</style>
