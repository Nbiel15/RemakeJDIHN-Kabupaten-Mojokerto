<script setup>
import { onMounted, ref, watch } from 'vue'

const props = defineProps({
  active: {
    type: Boolean,
    default: false
  }
})

const cursor = ref(null)

onMounted(() => {
  window.addEventListener('mousemove', (e) => {
    if (!props.active) return // kalau nggak aktif, cursor nggak jalan
    cursor.value.style.left = e.clientX + 'px'
    cursor.value.style.top = e.clientY + 'px'
  })

  document.addEventListener('mouseover', (e) => {
    if (!props.active) return
    const target = e.target.closest(
      'a, button, [href], [role="button"], [role="link"], .cursor-target'
    )
    if (target) {
      cursor.value.classList.add('cursor-hovered')
    } else {
      cursor.value.classList.remove('cursor-hovered')
    }
  })
})
</script>

<template>
  <div
    v-if="active"
    ref="cursor"
    class="fixed pointer-events-none z-[9999] w-8 h-8 border-2 border-white rounded-full transition-all duration-300 ease-out -translate-x-1/2 -translate-y-1/2 hidden lg:block"
  ></div>
</template>

<style scoped>
.cursor-hovered {
  transform: scale(2);
  opacity: 0;
}
</style>
