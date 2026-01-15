<template>
  <div class="bg-gray-50 min-h-screen pb-24">
    <div class="bg-white px-6 py-6 border-b sticky top-0 z-30">
      <h1 class="text-xl font-bold text-gray-800 tracking-tight">工程案例</h1>
      <p class="text-[10px] text-[#c2a15f] font-bold uppercase tracking-widest mt-1">Project Exhibition</p>
    </div>

    <div class="p-4 space-y-6">
      <div v-for="item in cases" :key="item.id" class="bg-white rounded-3xl overflow-hidden shadow-md border border-gray-100 transition-transform active:scale-[0.98]">
        <div class="h-56 bg-gray-200 relative">
          <img :src="item.image" class="w-full h-full object-cover" alt="案例图" />
          <div class="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white text-[10px] px-3 py-1 rounded-full font-bold">
            {{ item.tag }}
          </div>
        </div>
        <div class="p-5">
          <div class="flex justify-between items-start mb-2">
            <h3 class="font-bold text-gray-800 text-lg">{{ item.title }}</h3>
          </div>
          <p class="text-xs text-gray-500 leading-relaxed mb-4">
            {{ item.description }}
          </p>
          <div class="flex flex-wrap gap-2">
            <span v-for="stone in item.stones" :key="stone" class="text-[9px] bg-[#fdfaf5] text-[#c2a15f] border border-[#c2a15f]/20 px-2 py-0.5 rounded-md font-medium">
              # {{ stone }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="text-center py-10">
      <p class="text-gray-300 text-xs">—— 更多精品案例持续更新中 ——</p>
    </div>
  </div>
</template>

<script setup lang="ts">
const cases = [
  {
    id: 1,
    title: '海德堡私人别墅项目',
    tag: '别墅豪宅',
    description: '客厅大面积使用卡拉拉白对拼大板，纹理自然衔接，营造出通透现代的极简氛围。',
    stones: ['卡拉拉白', '爵士白'],
    image: 'https://images.unsplash.com/photo-1600607687940-4e524cb35d03?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: '万达尊酒店大厅',
    tag: '酒店空间',
    description: '地面采用云多拉灰镜面处理，搭配黑色拼花线条，展现商业空间的沉稳与奢华感。',
    stones: ['云多拉灰', '黑金沙'],
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    title: '盛世华府电梯厅',
    tag: '公共空间',
    description: '电梯间墙面采用香槟色大理石干挂，防火防撞，经久耐用且易于维护。',
    stones: ['阿曼米黄'],
    image: 'https://images.unsplash.com/photo-1551133990-7ccc23bd4941?auto=format&fit=crop&w=800&q=80'
  }
]
</script>