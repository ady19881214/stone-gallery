<template>
  <div class="bg-gray-50 min-h-screen pb-48 text-gray-800 font-sans">
    
    <div class="sticky top-0 bg-white/90 backdrop-blur-md z-50 px-4 py-3 flex items-center justify-between border-b border-gray-100">
      <button @click="$router.back()" class="text-gray-600 active-scale p-2 w-10 h-10 flex items-center justify-center">
        <i class="fas fa-chevron-left"></i>
      </button>
      <h1 class="font-bold text-gray-800 tracking-tight">{{ product?.name || '石材详情' }}</h1>
      <button @click="shareProduct" class="text-gray-600 active-scale p-2 w-10 h-10 flex items-center justify-center">
        <i class="fas fa-share-alt"></i>
      </button>
    </div>

    <div class="relative h-[40vh] bg-[#1a1a1a] group">
      <div class="absolute inset-0 z-0 overflow-hidden">
        <img v-if="mainImageUrl" :src="mainImageUrl" class="w-full h-full object-cover blur-2xl opacity-30 scale-110" />
      </div>
      <div ref="scrollContainer" class="relative z-10 h-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth">
        <div v-for="(img, idx) in allSlabImages" :key="idx" class="w-full h-full flex-shrink-0 snap-center flex items-center justify-center p-6">
          <img :src="API_URL + img.url" class="max-w-full max-h-full object-contain rounded-lg shadow-2xl shadow-black/50" />
        </div>
      </div>
      <button v-show="allSlabImages.length > 1" @click="scroll('left')" class="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full text-white flex items-center justify-center hover:bg-white/20 transition-all">
        <i class="fas fa-chevron-left text-sm"></i>
      </button>
      <button v-show="allSlabImages.length > 1" @click="scroll('right')" class="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full text-white flex items-center justify-center hover:bg-white/20 transition-all">
        <i class="fas fa-chevron-right text-sm"></i>
      </button>
    </div>

    <div class="px-5 -mt-8 relative z-40">
      <div class="bg-white rounded-[2.5rem] shadow-xl p-6 border border-gray-50">
        <div class="text-center mb-8">
          <div class="text-2xl font-black text-gray-900 mb-1 tracking-tight">{{ product?.name }}</div>
          <div class="text-[10px] text-gray-400 uppercase tracking-[0.3em] font-bold mb-3">
            {{ translate('material', product?.material) }} / {{ product?.origin || 'Imported' }}
          </div>
          <div class="text-2xl font-black text-[#c2a15f] tracking-tighter">¥ {{ product?.price || '询价' }}</div>
        </div>

        <div class="grid grid-cols-2 gap-4 mb-8">
          <div v-for="item in coreSpecs" :key="item.label" class="text-center p-4 bg-gray-50 rounded-2xl border border-gray-100/50">
            <div class="text-[9px] text-gray-400 font-bold uppercase tracking-widest mb-1">{{ item.label }}</div>
            <div class="font-bold text-gray-800 text-sm">{{ item.value }}</div>
          </div>
        </div>

        <div class="mb-4" v-if="translatedSpaces.length">
          <h3 class="text-sm font-bold mb-4 flex items-center gap-2 px-2 border-l-4 border-[#c2a15f]">应用场景</h3>
          <div class="grid grid-cols-3 gap-3">
            <div v-for="space in translatedSpaces" :key="space" class="text-center p-3 bg-gray-50/50 border border-dashed border-gray-200 rounded-2xl">
              <i :class="getSpaceIcon(space)" class="text-[#c2a15f] text-lg mb-1.5 block"></i>
              <div class="text-[10px] font-bold text-gray-600">{{ space }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="product?.gallery?.length" class="px-5 mt-10">
      <div class="flex items-end justify-between mb-8 px-2 border-l-4 border-[#c2a15f] pl-4">
        <div>
          <h3 class="text-xl font-black text-gray-900">实景效果</h3>
          <p class="text-[9px] text-gray-400 mt-1 uppercase tracking-widest font-bold">Design Inspiration</p>
        </div>
      </div>
      <div class="space-y-6">
        <div v-for="gImg in product.gallery" :key="gImg.id" class="rounded-[2rem] overflow-hidden shadow-lg">
          <img :src="API_URL + gImg.url" class="w-full h-auto block" loading="lazy" />
        </div>
      </div>
    </div>

    <div class="fixed bottom-20 left-4 right-4 z-[60] flex gap-3 pointer-events-none">
      <a href="tel:13821988032" class="pointer-events-auto flex-1 h-14 bg-gray-900 text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-2xl active:scale-95 transition-all">
        <i class="fas fa-phone-alt"></i> 电话咨询
      </a>
      <button @click="shareProduct" class="pointer-events-auto flex-1 h-14 bg-[#c2a15f] text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#c2a15f]/30 active:scale-95 transition-all">
        <i class="fab fa-weixin text-lg"></i> 立即咨询
      </button>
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
import { ref, onMounted, computed, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const API_URL = 'http://localhost:1337'
const product = ref<any>(null)
const scrollContainer = ref<HTMLElement | null>(null)

const i18n: any = {
  material: { marble: '天然大理石', luxury_stone: '珍贵奢石', quartzite: '天然石英石', granite: '花岗岩' },
  category: { luxury: '奢石系列', white: '白色系列', black: '黑色系列', grey: '灰色系列', beige: '米黄系列' },
  spaces: { 'Hotel lobby': '酒店大堂', 'Living room': '客厅主墙', 'Bathroom': '卫浴空间', 'Villa': '私家别墅', 'Commercial': '商业空间' }
}

const translate = (key: string, val: string) => i18n[key]?.[val] || val || '---'

const loadData = async () => {
  const docId = route.params.id
  try {
    const res = await fetch(`${API_URL}/api/products/${docId}?populate=*`)
    const json = await res.json()
    if (json.data) product.value = json.data
  } catch (err) { console.error('加载详情失败:', err) }
}

const scroll = (dir: 'left' | 'right') => {
  if (!scrollContainer.value) return
  const offset = scrollContainer.value.offsetWidth
  scrollContainer.value.scrollBy({ left: dir === 'left' ? -offset : offset, behavior: 'smooth' })
}

const allSlabImages = computed(() => {
  const imgs = []
  if (product.value?.image) imgs.push(product.value.image)
  if (product.value?.slab_gallery) imgs.push(...product.value.slab_gallery)
  return imgs
})

const mainImageUrl = computed(() => product.value?.image?.url ? API_URL + product.value.image.url : '')

const coreSpecs = computed(() => [
  { label: '石材类型', value: translate('material', product.value?.material) },
  { label: '产地 / Origin', value: product.value?.origin || '意大利' },
  { label: '分类 / Category', value: translate('category', product.value?.category) },
  { label: '库存 / Stock', value: '现货 (Large Slabs)' }
])

const translatedSpaces = computed(() => {
  const s = product.value?.spaces
  if (!s) return []
  return (Array.isArray(s) ? s : [s]).map(item => translate('spaces', item))
})

const getSpaceIcon = (space: string) => {
  const icons: any = { '酒店大堂': 'fas fa-hotel', '客厅主墙': 'fas fa-home', '卫浴空间': 'fas fa-bath', '私家别墅': 'fas fa-vihara', '商业空间': 'fas fa-store' }
  return icons[space] || 'fas fa-border-all'
}

const shareProduct = () => alert('正在连接微信客服...')

onMounted(loadData)
watch(() => route.params.id, loadData)
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
.active-scale:active { transform: scale(0.95); transition: 0.1s; }
.safe-bottom { padding-bottom: calc(env(safe-area-inset-bottom) + 0.5rem); }
</style>