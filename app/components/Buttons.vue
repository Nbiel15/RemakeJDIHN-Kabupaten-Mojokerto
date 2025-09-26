<template>
  <button
    class="relative px-3 py-2  text-white border-[2px] border-white rounded-full overflow-hidden group"
  >
    <span
      class="absolute inset-0 bg-white transition-transform duration-300 scale-x-0 origin-left group-hover:scale-x-100 "
    ></span>
    <span class="relative z-10 group-hover:text-black">
        <slot />
    </span>
  </button>
</template>