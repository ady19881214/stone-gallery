import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProductsView from '../views/ProductsView.vue'
import ProductDetailView from '../views/ProductDetailView.vue'
import CasesView from '../views/CasesView.vue'
import AboutView from '../views/AboutView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/products',
      name: 'products',
      component: ProductsView
    },
    {
      // 动态路由配置：确保这里有逗号连接上下的对象
      path: '/product/:id', 
      name: 'product-detail',
      component: ProductDetailView
    },
    {
      path: '/cases',
      name: 'cases',
      component: CasesView
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView
    }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router