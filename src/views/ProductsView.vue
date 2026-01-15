<template>
  <div class="bg-gray-50 min-h-screen pb-32 text-gray-800 font-sans">
    <div class="h-[30vh] bg-[#1f2933] flex flex-col items-center justify-center text-white px-6 text-center relative overflow-hidden">
      <div class="absolute inset-0 opacity-20">
        <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" class="w-full h-full object-cover" />
      </div>
      
      <div class="relative z-10 w-full max-w-md">
        <h1 class="text-2xl font-bold tracking-wide mb-1">
          石材<span class="text-[#c2a15f]">库</span>
        </h1>
        <p class="text-[10px] text-gray-400 uppercase tracking-[0.3em] mb-6">Premium Stone Collection</p>
        
        <div class="relative">
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="搜索石材名称..." 
            class="w-full px-5 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#c2a15f] transition-all text-sm"
          >
          <i class="fas fa-search absolute right-5 top-1/2 -translate-y-1/2 text-gray-400"></i>
        </div>
      </div>
    </div>

    <div class="px-5 -mt-8 mb-8 relative z-20">
      <div class="bg-white rounded-[2rem] shadow-xl p-5 border border-gray-50">
        <h2 class="text-[10px] font-bold mb-4 flex items-center gap-2 text-gray-400 uppercase tracking-widest px-1">
          <i class="fas fa-layer-group text-[#c2a15f]"></i>
          选择系列 / Series
        </h2>
        
        <div class="grid grid-cols-3 gap-3">
          <button 
            v-for="cat in colorCategories" :key="cat.id"
            @click="currentFilter.color = cat.id"
            :class="['flex flex-col items-center p-3 rounded-2xl border transition-all active:scale-90', 
                      currentFilter.color === cat.id ? 'bg-[#fdfaf5] border-[#c2a15f] shadow-inner' : 'bg-white border-gray-100']"
          >
            <div :class="['w-10 h-10 rounded-xl flex items-center justify-center mb-2 shadow-sm', cat.bgClass]">
              <i :class="['fas text-sm', cat.icon, currentFilter.color === cat.id ? 'text-white' : 'text-gray-500']"></i>
            </div>
            <span :class="['text-[11px] font-bold', currentFilter.color === cat.id ? 'text-[#c2a15f]' : 'text-gray-500']">{{ cat.name }}</span>
          </button>
        </div>
      </div>
    </div>

    <div class="px-5">
      <div class="flex items-center justify-between mb-5 px-1">
        <h2 class="text-lg font-bold flex items-center gap-2">
          <i class="fas fa-gem text-[#c2a15f]"></i>
          {{ currentFilter.color === 'all' ? '全部石材' : '筛选结果' }}
        </h2>
        <span class="text-[10px] font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded-lg uppercase tracking-widest">
          {{ filteredProducts.length }} Items
        </span>
      </div>

      <div v-if="loading" class="py-20 text-center">
        <i class="fas fa-circle-notch fa-spin text-[#c2a15f] text-3xl"></i>
        <p class="text-xs text-gray-400 mt-4 tracking-widest">正在为您甄选...</p>
      </div>

      <div v-else class="grid grid-cols-1 gap-4">
        <router-link 
          v-for="item in filteredProducts" 
          :key="item.id"
          :to="'/product/' + item.documentId"
          class="flex items-center gap-4 p-3 bg-white border border-gray-100 rounded-[1.5rem] active:scale-[0.98] transition-all shadow-sm hover:shadow-md"
        >
          <div class="w-20 h-20 rounded-2xl bg-gray-100 overflow-hidden flex-shrink-0 border border-gray-50">
            <img :src="getImageUrl(item)" class="w-full h-full object-cover" loading="lazy" />
          </div>

          <div class="flex-1 min-w-0">
            <h3 class="font-bold text-gray-800 text-base truncate mb-1">{{ getAttr(item).name }}</h3>
            <div class="flex items-center gap-2">
              <span class="text-[9px] px-2 py-0.5 bg-gray-100 text-gray-500 rounded font-bold uppercase tracking-tighter">
                {{ getAttr(item).origin || '进口' }}
              </span>
              <span class="text-xs font-black text-[#c2a15f]">
                ¥ {{ getAttr(item).price || '询价' }}
              </span>
            </div>
            <p class="text-[9px] text-gray-300 mt-2 truncate uppercase tracking-widest">
              {{ getAttr(item).material }} / {{ getAttr(item).category }}
            </p>
          </div>

          <div class="pr-2">
            <div class="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center">
              <i class="fas fa-chevron-right text-gray-300 text-[10px]"></i>
            </div>
          </div>
        </router-link>
      </div>

      <div v-if="!loading && filteredProducts.length === 0" class="py-24 text-center">
        <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <i class="fas fa-search text-gray-300 text-2xl"></i>
        </div>
        <p class="text-gray-400 text-sm tracking-widest font-bold uppercase">No Products Found</p>
        <p class="text-gray-300 text-xs mt-2">尝试更换搜索词或分类</p>
      </div>
    </div>
      <nav class="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-gray-100 flex justify-around py-3 z-[70] safe-bottom shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
      <router-link to="/" class="flex flex-col items-center gap-1 text-gray-400">
        <i class="fas fa-home text-lg"></i>
        <span class="text-[9px] font-bold">首页</span>
      </router-link>
      <router-link to="/products" class="flex flex-col items-center gap-1 text-[#c2a15f]">
        <i class="fas fa-gem text-lg"></i>
        <span class="text-[9px] font-bold">石材库</span>
      </router-link>
      <router-link to="/cases" class="flex flex-col items-center gap-1 text-gray-400">
        <i class="fas fa-images text-lg"></i>
        <span class="text-[9px] font-bold">案例</span>
      </router-link>
      <router-link to="/about" class="flex flex-col items-center gap-1 text-gray-400">
        <i class="fas fa-user text-lg"></i>
        <span class="text-[9px] font-bold">关于</span>
      </router-link>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive, watch, computed } from 'vue'

const API_URL = 'http://localhost:1337'
const products = ref<any[]>([])
const loading = ref(true)
const searchQuery = ref('')

const currentFilter = reactive({
  color: 'all'
})

const colorCategories = [
  { name: '全部', id: 'all', icon: 'fa-border-all', bgClass: 'bg-gray-800' },
  { name: '白色系', id: 'white', icon: 'fa-snowflake', bgClass: 'bg-gray-100 text-gray-400' },
  { name: '灰色系', id: 'grey', icon: 'fa-cloud', bgClass: 'bg-gray-400' },
  { name: '米黄系', id: 'beige', icon: 'fa-sun', bgClass: 'bg-amber-100' },
  { name: '黑色系', id: 'black', icon: 'fa-moon', bgClass: 'bg-black' },
  { name: '奢石', id: 'luxury', icon: 'fa-gem', bgClass: 'bg-[#c2a15f]' }
]

// 兼容函数
const getAttr = (item: any) => item.attributes ? item.attributes : item

// 图片获取逻辑
const getImageUrl = (item: any) => {
  const attr = getAttr(item)
  const imgData = attr.image?.data?.attributes || attr.image?.data || attr.image
  if (imgData?.url) {
    return imgData.url.startsWith('http') ? imgData.url : (API_URL + imgData.url)
  }
  return 'https://placehold.co/200x200?text=No+Image'
}

const fetchProducts = async () => {
  loading.value = true
  try {
    let url = `${API_URL}/api/products?populate=*&sort=createdAt:desc`
    
    // 如果不是“全部”，则添加 Strapi 过滤器
    if (currentFilter.color !== 'all') {
      url += `&filters[category][$containsi]=${currentFilter.color}`
    }
    
    const res = await fetch(url)
    const json = await res.json()
    products.value = json.data || []
  } catch (err) {
    console.error('加载失败:', err)
  } finally {
    loading.value = false
  }
}

// 搜索逻辑
const filteredProducts = computed(() => {
  if (!searchQuery.value) return products.value
  return products.value.filter(item => {
    const name = getAttr(item).name || ''
    return name.toLowerCase().includes(searchQuery.value.toLowerCase())
  })
})

watch(() => currentFilter.color, () => {
  searchQuery.value = ''
  fetchProducts()
})

onMounted(fetchProducts)
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>