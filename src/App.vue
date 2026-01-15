<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    
    <main class="flex-1">
      <router-view />
    </main>

    <nav class="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-3">
  <router-link to="/" class="flex flex-col items-center" active-class="text-gold">
    <i class="fas fa-home"></i><span class="text-[10px]">首页</span>
  </router-link>
  <router-link to="/products" class="flex flex-col items-center" active-class="text-gold">
    <i class="fas fa-gem"></i><span class="text-[10px]">石材库</span>
  </router-link>
  <router-link to="/cases" class="flex flex-col items-center" active-class="text-gold">
    <i class="fas fa-images"></i><span class="text-[10px]">案例</span>
  </router-link>
  <router-link to="/about" class="flex flex-col items-center" active-class="text-gold">
    <i class="fas fa-user"></i><span class="text-[10px]">关于</span>
  </router-link>
</nav>
  </div>
</template>

<script setup lang="ts">
// 确保这里没有任何会阻止渲染的逻辑
</script>