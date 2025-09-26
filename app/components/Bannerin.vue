<template>
  <div 
    class="relative w-full h-[400px] flex items-center justify-center text-white overflow-hidden rounded-b-3xl"
  >
   
    <div class="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#1E40AF] to-[#06B6D4] opacity-95"></div>

    
    <div class="absolute inset-0 flex justify-center items-center overflow-hidden">
      <div class="w-full h-full opacity-15 text-white text-[80px] space-x-6 space-y-6 flex flex-wrap justify-center items-center">
        <slot name="icons"></slot>
      </div>
    </div>

  
    <div class="relative z-10 text-center max-w-3xl px-4">
      <slot name="content"></slot>
    </div>

    <div class="absolute right-5 bottom-0 max-w-[280px] opacity-90">
      <slot name="decoration"></slot>
    </div>
  </div>
</template>
