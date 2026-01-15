<template>
  <div class="bg-gray-50 min-h-screen pb-24 text-gray-800">
    <div class="px-6 py-10 bg-white">
      <h1 class="text-2xl font-bold tracking-tight">精品案例</h1>
      <p class="text-[10px] text-[#c2a15f] font-bold uppercase tracking-[0.2em] mt-1">Our Featured Projects</p>
    </div>

    <div class="p-5 space-y-12">
      <div v-for="(item, caseIdx) in cases" :key="item.id" class="group">
        
        <div class="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-gray-200">
          
          <template v-if="item.gallery?.length > 1">
            <button 
              @click="scrollGallery(caseIdx, 'left')"
              class="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-black/20 backdrop-blur-md rounded-full text-white flex items-center justify-center active:scale-90 transition-all border border-white/10"
            >
              <i class="fas fa-chevron-left"></i>
            </button>
            <button 
              @click="scrollGallery(caseIdx, 'right')"
              class="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-black/20 backdrop-blur-md rounded-full text-white flex items-center justify-center active:scale-90 transition-all border border-white/10"
            >
              <i class="fas fa-chevron-right"></i>
            </button>
          </template>

          <div 
            :ref="el => galleryRefs[caseIdx] = el"
            class="flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth"
          >
            <div v-for="(img, idx) in item.gallery" :key="idx" class="w-full flex-shrink-0 snap-center h-[45vh]">
              <img :src="API_URL + img.url" class="w-full h-full object-cover" />
            </div>
          </div>
          
          <div v-if="item.gallery?.length > 1" class="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/30 backdrop-blur-md text-white text-[9px] px-4 py-1.5 rounded-full tracking-widest">
            {{ item.gallery.length }} PHOTOS
          </div>

          <div class="absolute top-6 left-6 bg-[#c2a15f] text-white text-[10px] px-4 py-1 rounded-full font-bold uppercase shadow-lg">
            {{ item.category || '精选项目' }}
          </div>
        </div>

        <div class="mt-6 px-4">
          <div class="flex items-center gap-2 text-gray-400 text-[11px] mb-2">
            <i class="fas fa-map-marker-alt text-[#c2a15f]"></i>
            <span class="font-medium tracking-wide">{{ item.location }}</span>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-3">{{ item.title }}</h3>
          <p class="text-sm text-gray-500 leading-relaxed italic border-l-2 border-gray-100 pl-4">
            {{ item.content || '未填写项目描述' }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const API_URL = 'http://localhost:1337'
const cases = ref<any[]>([])
const loading = ref(true)

// 用于控制多个案例滚动的引用集合
const galleryRefs = ref<any[]>([])

// 获取数据
onMounted(async () => {
  try {
    const res = await fetch(`${API_URL}/api/cases?populate=*`)
    const json = await res.json()
    cases.value = json.data || []
  } catch (err) {
    console.error('案例加载失败', err)
  } finally {
    loading.value = false
  }
})

// 箭头控制滚动逻辑
const scrollGallery = (index: number, direction: 'left' | 'right') => {
  const container = galleryRefs.value[index]
  if (container) {
    const scrollAmount = container.clientWidth // 每次滚动一屏的宽度
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    })
  }
}
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar { display: none; }
/* 兼容所有浏览器的平滑滚动 */
.scroll-smooth {
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
}
</style>