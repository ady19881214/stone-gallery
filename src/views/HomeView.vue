<template>
  <div class="bg-gray-50 text-gray-800 font-sans pb-24 min-h-screen">
    <div v-if="loading && !homeData" class="fixed inset-0 z-[100] bg-white flex items-center justify-center">
      <div class="text-center">
        <i class="fas fa-circle-notch fa-spin text-3xl text-[#c2a15f] mb-2"></i>
        <p class="text-xs text-gray-400">正在连接石材库...</p>
      </div>
    </div>

    <header class="relative h-[45vh] flex items-center justify-center overflow-hidden">
      <img 
        :src="getHeroImage()" 
        class="absolute inset-0 w-full h-full object-cover scale-105"
        alt="背景大图"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-black/50 to-black/20"></div>
      
      <div class="relative z-10 text-center px-6">
        <h1 class="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">
          {{ homeData?.companyName || '盛世富邦装饰' }}
        </h1>
        <p class="text-white/80 text-[10px] tracking-[0.3em] uppercase mb-6">
          {{ homeData?.heroSlogan || 'Tianjin Shengshi Fubang' }}
        </p>
        <div class="w-12 h-1 bg-[#c2a15f] mx-auto"></div>
      </div>
    </header>

    <section class="px-5 -mt-8 relative z-20 mb-10">
      <div class="bg-white rounded-3xl shadow-xl py-8 px-2 grid grid-cols-4 gap-2 border border-gray-100">
        <router-link to="/products" class="flex flex-col items-center group">
          <div class="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center mb-2 group-active:scale-90 transition-transform shadow-sm text-[#c2a15f]">
            <i class="fas fa-gem text-lg"></i>
          </div>
          <span class="text-[11px] font-medium text-gray-600">石材供应</span>
        </router-link>

        <router-link to="/cases" class="flex flex-col items-center group">
          <div class="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-2 group-active:scale-90 transition-transform shadow-sm text-blue-500">
            <i class="fas fa-tools text-lg"></i>
          </div>
          <span class="text-[11px] font-medium text-gray-600">装饰工程</span>
        </router-link>

        <router-link to="/about" class="flex flex-col items-center group">
          <div class="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-2 group-active:scale-90 transition-transform shadow-sm text-green-500">
            <i class="fas fa-drafting-compass text-lg"></i>
          </div>
          <span class="text-[11px] font-medium text-gray-600">设计咨询</span>
        </router-link>

        <router-link to="/about" class="flex flex-col items-center group">
          <div class="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center mb-2 group-active:scale-90 transition-transform shadow-sm text-red-500">
            <i class="fas fa-box-open text-lg"></i>
          </div>
          <span class="text-[11px] font-medium text-gray-600">样品寄送</span>
        </router-link>
      </div>
    </section>

    <section class="px-6 mb-12">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-xl font-bold border-l-4 border-[#c2a15f] pl-3">企业实力</h2>
        <router-link to="/about" class="text-xs text-gray-400">了解更多 <i class="fas fa-chevron-right ml-1"></i></router-link>
      </div>
      
      <div class="bg-[#1f2933] rounded-3xl p-6 text-white relative overflow-hidden shadow-lg">
        <i class="fas fa-quote-left absolute top-4 right-4 text-white/10 text-6xl"></i>
        <p class="text-sm leading-relaxed mb-6 relative z-10">
          天津盛世富邦装饰工程有限公司，专注中高端石材工程。我们拥有自营石材加工厂与专业施工团队。
        </p>
        <div class="flex gap-4 relative z-10">
          <div class="text-center flex-1 py-3 bg-white/5 rounded-2xl border border-white/10">
            <div class="text-xl font-bold text-[#c2a15f]">{{ homeData?.yearsOfExp || '15' }}+</div>
            <div class="text-[9px] text-gray-400 uppercase mt-1">从业年限</div>
          </div>
          <div class="text-center flex-1 py-3 bg-white/5 rounded-2xl border border-white/10">
            <div class="text-xl font-bold text-[#c2a15f]">{{ homeData?.casesCount || '500' }}+</div>
            <div class="text-[9px] text-gray-400 uppercase mt-1">完工案例</div>
          </div>
        </div>
      </div>
    </section>

    <section class="px-6 mb-10">
      <h2 class="text-xl font-bold mb-6 border-l-4 border-[#c2a15f] pl-3">服务流程</h2>
      <div class="relative space-y-4">
        <div v-for="(step, index) in steps" :key="index" class="flex items-start gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs" 
               :class="index === 0 ? 'bg-[#c2a15f] text-white' : 'bg-gray-50 text-gray-400'">
            0{{ index + 1 }}
          </div>
          <div class="flex-1">
            <h4 class="font-bold text-sm mb-1">{{ step.title }}</h4>
            <p class="text-[11px] text-gray-500 leading-relaxed">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

// 1. 配置参数
const API_URL = 'http://localhost:1337' // 确保你的 Strapi 在运行
const homeData = ref<any>(null)
const loading = ref(true)

// 2. 默认服务流程数据
const steps = [
  { title: '需求确认', desc: '专业顾问一对一沟通，明确装修风格与预算。' },
  { title: '实地看样', desc: '前往展示库或寄送样品，确认石材纹理。' },
  { title: '精准测量', desc: '红外线量尺，出具 CAD 放样图纸。' },
  { title: '工厂加工', desc: '红外线切割与六面防护，确保品质。' },
  { title: '专业施工', desc: '金牌施工队进场，严格执行干挂标准。' },
  { title: '售后维护', desc: '提供质保服务与长期石材保养建议。' }
]

// 3. 辅助函数：处理图片路径
const getHeroImage = () => {
  if (homeData.value?.heroImage?.url) {
    return API_URL + homeData.value.heroImage.url
  }
  return 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
}

// 4. 获取数据
onMounted(async () => {
  try {
    const res = await fetch(`${API_URL}/api/homepage?populate=*`)
    if (!res.ok) throw new Error('网络请求失败')
    const json = await res.json()
    
    // Strapi v5 专用：数据直接在 json.data 里面
    if (json.data) {
      homeData.value = json.data
      console.log('数据同步成功:', homeData.value.companyName)
    }
  } catch (err) {
    console.warn('正在使用本地默认值:', err)
  } finally {
    loading.value = false
  }
})
</script>