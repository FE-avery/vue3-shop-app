<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { upgrade } from '@ombro/h5plus'

const router = useRouter()
const mobileMenuOpen = ref(false)

console.log('App.vue script setup 开始执行')

// 监听路由变化
watch(
  () => router.currentRoute.value,
  (newRoute) => {
    console.log('路由变化:', newRoute.path, newRoute.name)
  },
  { immediate: true },
)

onMounted(() => {
  console.log('App.vue 组件已挂载')
  console.log('当前路由:', router.currentRoute.value.path)

  // 强制导航到首页，确保组件加载
  setTimeout(() => {
    console.log('强制导航到首页')
    if (!router.currentRoute.value.name) {
      router.replace({ name: 'home' })
    }
  }, 100)

  // 检查应用更新（延迟3秒，确保应用完全加载）
  setTimeout(() => {
    checkAppUpdate()
  }, 3000)
})

// 使用@ombro/h5plus检查应用更新
const checkAppUpdate = async () => {
  try {
    await upgrade({
      // 服务器上manifest.json的访问地址，替换为您的实际服务器地址
      manifestUrl: `http://42.192.51.159:8866/manifest.json?t=${Date.now()}`,
      // 安装完成后的行为：'restart' 立即重启 | 'none' 下次启动生效
      behavior: 'restart',
    })

    console.log('热更新检查完成')
  } catch (error) {
    console.error('热更新检查失败:', error)
  }
}

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

// 安全的导航方法，避免重复导航到同一路由
const navigateToHome = () => {
  if (router.currentRoute.value.path !== '/') {
    router.push('/')
  }
}

const navigateToProducts = () => {
  if (router.currentRoute.value.path !== '/products') {
    router.push('/products')
  }
}

const navigateToCart = () => {
  if (router.currentRoute.value.path !== '/cart') {
    router.push('/cart')
  }
}

const navigateToSettings = () => {
  if (router.currentRoute.value.path !== '/settings') {
    router.push('/settings')
  }
}
</script>

<template>
  <div id="app" class="app-container">
    <!-- 顶部导航栏 -->
    <header class="app-header">
      <div class="container">
        <nav class="nav-bar flex items-center justify-between">
          <div class="logo">
            <h1>UniApp商城</h1>
          </div>
          <!-- 桌面端导航菜单 -->
          <div class="nav-menu desktop-only">
            <ul class="flex items-center">
              <li><router-link to="/" class="nav-link">首页</router-link></li>
              <li><router-link to="/products" class="nav-link">商品</router-link></li>
              <li><router-link to="/cart" class="nav-link">购物车</router-link></li>
              <li><router-link to="/settings" class="nav-link">设置</router-link></li>
            </ul>
          </div>
          <!-- 移动端菜单按钮 -->
          <button class="menu-toggle mobile-only" @click="toggleMobileMenu">
            <span class="hamburger"></span>
          </button>
        </nav>
      </div>
    </header>

    <!-- 主内容区域 -->
    <main class="app-main">
      <router-view />
    </main>

    <!-- 移动端底部导航 -->
    <nav class="bottom-nav mobile-only">
      <div class="bottom-nav-item" @click="navigateToHome">
        <span class="nav-icon">🏠</span>
        <span class="nav-text">首页</span>
      </div>
      <div class="bottom-nav-item" @click="navigateToProducts">
        <span class="nav-icon">🛍️</span>
        <span class="nav-text">商品</span>
      </div>
      <div class="bottom-nav-item" @click="navigateToCart">
        <span class="nav-icon">🛒</span>
        <span class="nav-text">购物车</span>
      </div>
      <div class="bottom-nav-item" @click="navigateToSettings">
        <span class="nav-icon">⚙️</span>
        <span class="nav-text">设置</span>
      </div>
    </nav>
  </div>
</template>

<style scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 顶部导航样式 - 使用px单位，PostCSS会自动转换为rem */
.app-header {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-bar {
  height: 60px;
  padding: 0 16px;
}

.logo h1 {
  margin: 0;
  color: #333;
  font-weight: 600;
  font-size: 20px;
}

.nav-menu ul {
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 24px;
}

.nav-link {
  text-decoration: none;
  color: #666;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 6px;
  transition: all 0.3s ease;
  font-size: 16px;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: #007aff;
  background-color: #f0f8ff;
}

/* 移动端菜单按钮 */
.menu-toggle {
  background: none;
  border: none;
  padding: 8px;
  cursor: pointer;
}

.hamburger {
  display: block;
  width: 24px;
  height: 2px;
  background: #333;
  position: relative;
}

.hamburger::before,
.hamburger::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 2px;
  background: #333;
  transition: all 0.3s ease;
}

.hamburger::before {
  top: -8px;
}

.hamburger::after {
  bottom: -8px;
}

/* 主内容区域 */
.app-main {
  flex: 1;
  padding-bottom: 70px; /* 为移动端底部导航留出空间 */
}

/* 移动端底部导航 */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #fff;
  border-top: 1px solid #eee;
  display: flex;
  justify-content: space-around;
  padding: 8px 0;
  z-index: 100;
  height: 60px;
}

.bottom-nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4px;
  cursor: pointer;
  transition: color 0.3s ease;
  min-width: 60px;
}

.bottom-nav-item:hover {
  color: #007aff;
}

.nav-icon {
  font-size: 20px;
  margin-bottom: 2px;
}

.nav-text {
  font-size: 12px;
  color: #666;
}

.bottom-nav-item:hover .nav-text {
  color: #007aff;
}

/* 桌面端隐藏底部导航 */
@media screen and (min-width: 1024px) {
  .app-main {
    padding-bottom: 0;
  }

  .nav-bar {
    padding: 0;
  }
}

/* 移动端调整 */
@media screen and (max-width: 767px) {
  .logo h1 {
    font-size: 18px;
  }

  .nav-bar {
    padding: 0 12px;
  }
}
</style>
