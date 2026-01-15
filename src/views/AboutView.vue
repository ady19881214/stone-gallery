<template>
  <div class="bg-gray-50 min-h-screen pb-32 font-sans text-gray-800">
    
    <header class="relative h-[30vh] flex items-end justify-start px-6 pb-8 overflow-hidden bg-[#1f2933]">
      <div class="absolute inset-0 opacity-20">
        <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" class="w-full h-full object-cover" />
      </div>
      <div class="relative z-10">
        <h1 class="text-3xl font-bold text-white tracking-tight">关于我们</h1>
        <div class="w-10 h-1 bg-[#c2a15f] mt-3"></div>
      </div>
    </header>

    <section class="px-5 -mt-6 relative z-20">
      <div class="bg-white rounded-3xl p-6 shadow-xl shadow-gray-200/50 mb-6 border border-gray-50">
        <div class="flex items-center gap-2 mb-4">
          <i class="fas fa-university text-[#c2a15f]"></i>
          <span class="text-xs font-bold uppercase tracking-widest text-gray-400">Company Profile</span>
        </div>
        <p class="text-[13px] text-gray-600 leading-[1.8] text-justify">
          {{ aboutData?.description || '致力于为您提供从设计、选材到安装的一站式石材解决方案。我们拥有专业的加工厂与施工团队，确保每一块石材都能完美呈现建筑之美。' }}
        </p>
      </div>

      <div class="grid grid-cols-1 gap-4 mb-6">
        <a :href="'tel:' + aboutData?.phone" class="flex items-center gap-4 bg-[#fdfaf5] p-4 rounded-2xl border border-[#c2a15f]/10 active:scale-[0.98] transition-all">
          <div class="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#c2a15f]">
            <i class="fas fa-phone-alt text-lg"></i>
          </div>
          <div class="flex-1">
            <p class="text-[10px] text-[#c2a15f]/60 font-bold uppercase tracking-tighter">拨打咨询热线</p>
            <p class="text-base font-bold text-gray-800">{{ aboutData?.phone || '138-xxxx-xxxx' }}</p>
          </div>
          <i class="fas fa-external-link-alt text-[#c2a15f]/30 text-xs"></i>
        </a>

        <div @click="copyAddress" class="flex items-center gap-4 bg-white p-4 rounded-2xl border border-gray-100 active:scale-[0.98] transition-all shadow-sm">
          <div class="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-blue-500">
            <i class="fas fa-map-marker-alt text-lg"></i>
          </div>
          <div class="flex-1">
            <p class="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">公司总部地址</p>
            <p class="text-[13px] font-bold text-gray-800 leading-tight">{{ aboutData?.address || '点击复制地址' }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-3xl p-8 border border-gray-100 text-center shadow-sm">
        <div class="inline-block p-3 bg-gray-50 rounded-[2rem] mb-4 border border-dashed border-gray-200">
          <div class="w-40 h-40 bg-white rounded-2xl flex items-center justify-center overflow-hidden">
             <img v-if="aboutData?.wechatQR?.url" :src="API_URL + aboutData.wechatQR.url" class="w-full h-full object-contain" />
             <div v-else class="text-gray-200 flex flex-col items-center">
               <i class="fas fa-qrcode text-4xl mb-2"></i>
               <span class="text-[10px]">待上传二维码</span>
             </div>
          </div>
        </div>
        <h4 class="font-bold text-gray-800">添加专属客服微信</h4>
        <p class="text-[11px] text-gray-400 mt-1">获取报价单与高清样册图片</p>
      </div>
    </section>

    <div class="py-10 text-center">
      <p class="text-[10px] text-gray-300 tracking-widest uppercase">© 2026 Shengshi Fubang Decoration</p>
    </div>

    <nav class="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-gray-100 flex justify-around py-3 z-[100] safe-bottom">
      <router-link to="/" class="flex flex-col items-center gap-1 text-gray-400">
        <i class="fas fa-home text-lg"></i>
        <span class="text-[9px] font-bold">首页</span>
      </router-link>
      <router-link to="/products" class="flex flex-col items-center gap-1 text-gray-400">
        <i class="fas fa-gem text-lg"></i>
        <span class="text-[9px] font-bold">石材库</span>
      </router-link>
      <router-link to="/cases" class="flex flex-col items-center gap-1 text-gray-400">
        <i class="fas fa-images text-lg"></i>
        <span class="text-[9px] font-bold">案例</span>
      </router-link>
      <router-link to="/about" class="flex flex-col items-center gap-1 text-[#c2a15f]">
        <i class="fas fa-user text-lg"></i>
        <span class="text-[9px] font-bold">关于</span>
      </router-link>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const API_URL = 'http://localhost:1337'
const aboutData = ref<any>(null)

onMounted(async () => {
  try {
    const res = await fetch(`${API_URL}/api/about?populate=*`)
    const json = await res.json()
    if (json.data) {
      // 适配 Strapi v5
      aboutData.value = json.data.attributes || json.data
    }
  } catch (err) {
    console.warn('关于页数据获取失败', err)
  }
})

const copyAddress = () => {
  if (aboutData.value?.address) {
    navigator.clipboard.writeText(aboutData.value.address)
    alert('地址已复制到剪贴板')
  }
}
</script>

<style scoped>
/* 适配全面屏底部 */
.safe-bottom {
  padding-bottom: calc(env(safe-area-inset-bottom) + 0.75rem);
}

/* 激活状态的微动画 */
.router-link-active i {
  transform: translateY(-2px);
  transition: transform 0.2s ease;
}
</style>