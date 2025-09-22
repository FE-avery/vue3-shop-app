<template>
  <div class="home">
    <!-- 轮播图区域 -->
    <section class="banner-section">
      <div class="container">
        <div class="banner-carousel">
          <div class="banner-item active">
            <div class="banner-content">
              <h2>欢迎来到 UniApp 商城</h2>
              <p>精选好物，品质生活</p>
              <button class="btn btn-primary">立即购买</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 分类导航 -->
    <section class="category-section">
      <div class="container">
        <div class="category-grid grid grid-cols-4 grid-tablet-4 grid-desktop-6">
          <div class="category-item">
            <div class="category-icon">🍎</div>
            <span class="category-name">水果</span>
          </div>
          <div class="category-item">
            <div class="category-icon">👕</div>
            <span class="category-name">服装</span>
          </div>
          <div class="category-item">
            <div class="category-icon">📱</div>
            <span class="category-name">数码</span>
          </div>
          <div class="category-item">
            <div class="category-icon">🏠</div>
            <span class="category-name">家居</span>
          </div>
          <div class="category-item">
            <div class="category-icon">🎮</div>
            <span class="category-name">游戏</span>
          </div>
          <div class="category-item">
            <div class="category-icon">📚</div>
            <span class="category-name">图书</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 推荐商品 -->
    <section class="product-section">
      <div class="container">
        <h3 class="section-title">热门推荐</h3>
        <div class="product-grid grid grid-cols-2 grid-tablet-3 grid-desktop-4">
          <div class="product-card" v-for="i in 8" :key="i">
            <div class="product-image">
              <div class="placeholder-image">商品图片</div>
            </div>
            <div class="product-info">
              <h4 class="product-title">商品名称 {{ i }}</h4>
              <p class="product-price">¥99.00</p>
              <button class="btn btn-primary product-btn">加入购物车</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeMount } from 'vue'

// 首页逻辑
console.log('HomePage script setup 开始执行')

onBeforeMount(() => {
  console.log('HomePage onBeforeMount 钩子执行')
})

onMounted(() => {
  console.log('HomePage onMounted 钩子执行')
  console.log('HomePage 组件已成功挂载')
})
</script>

<style scoped>
.home {
  min-height: 100vh;
  background-color: #f5f5f5;
}

/* 轮播图区域 - 使用px单位 */
.banner-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 40px 0;
}

.banner-carousel {
  min-height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.banner-content {
  text-align: center;
}

.banner-content h2 {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 16px;
}

.banner-content p {
  font-size: 16px;
  margin-bottom: 24px;
  opacity: 0.9;
}

/* 分类导航 */
.category-section {
  background: white;
  padding: 24px 0;
  border-bottom: 1px solid #eee;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 8px;
  text-decoration: none;
  color: #333;
  transition: all 0.3s ease;
  cursor: pointer;
}

.category-item:hover {
  background-color: #f8f9fa;
  border-radius: 8px;
}

.category-icon {
  font-size: 32px;
  margin-bottom: 8px;
}

.category-name {
  font-size: 14px;
  color: #666;
  text-align: center;
}

/* 商品推荐区域 */
.product-section {
  padding: 32px 0;
}

.section-title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-bottom: 24px;
  text-align: center;
}

.product-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.3s ease;
  margin-bottom: 16px;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.product-image {
  height: 160px;
  background-color: #f8f9fa;
  display: flex;
  align-items: center;
  justify-content: center;
}

.placeholder-image {
  color: #999;
  font-size: 14px;
}

.product-info {
  padding: 16px;
}

.product-title {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin-bottom: 8px;
  line-height: 1.4;
}

.product-price {
  font-size: 18px;
  font-weight: 600;
  color: #e74c3c;
  margin-bottom: 12px;
}

.product-btn {
  width: 100%;
  padding: 8px 16px;
  font-size: 14px;
}

/* 响应式调整 */
@media screen and (max-width: 767px) {
  .banner-content h2 {
    font-size: 24px;
  }

  .banner-content p {
    font-size: 14px;
  }

  .category-icon {
    font-size: 28px;
  }

  .category-name {
    font-size: 12px;
  }

  .section-title {
    font-size: 20px;
  }

  .product-image {
    height: 140px;
  }

  .product-title {
    font-size: 14px;
  }

  .product-price {
    font-size: 16px;
  }
}

@media screen and (min-width: 1024px) {
  .banner-section {
    padding: 60px 0;
  }

  .banner-content h2 {
    font-size: 32px;
  }

  .banner-content p {
    font-size: 18px;
  }

  .product-image {
    height: 180px;
  }

  .section-title {
    font-size: 28px;
  }
}
</style>
