<template>
  <div class="settings">
    <div class="container">
      <h2 class="page-title">应用设置</h2>

      <!-- 版本信息 -->
      <div class="settings-section">
        <h3 class="section-title">版本信息</h3>
        <div class="version-info">
          <div class="version-item">
            <span class="label">应用版本</span>
            <span class="value">{{ appVersion || '未获取到版本信息' }}</span>
          </div>
          <div class="version-item">
            <span class="label">版本号</span>
            <span class="value">{{ versionCode || '未获取到版本号' }}</span>
          </div>
          <div class="version-item">
            <span class="label">应用ID</span>
            <span class="value">{{ appId || '未获取到应用ID' }}</span>
          </div>
        </div>
      </div>

      <!-- 更新设置 -->
      <div class="settings-section">
        <h3 class="section-title">应用更新</h3>
        <div class="update-section">
          <button class="btn btn-primary update-btn" @click="checkUpdate" :disabled="isChecking">
            {{ isChecking ? '检查中...' : '检查更新' }}
          </button>
          <p class="update-desc">检查并下载应用的最新版本</p>
        </div>
      </div>

      <!-- 其他设置 -->
      <div class="settings-section">
        <h3 class="section-title">其他设置</h3>
        <div class="setting-item">
          <span class="setting-label">自动检查更新</span>
          <label class="switch">
            <input type="checkbox" v-model="autoCheck" />
            <span class="slider"></span>
          </label>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { execPlus, checkVersion } from '@ombro/h5plus'

// 导入Plus类型
type WgtInfo = {
  appid: string
  version: string
  name: string
  description: string
  author: string
  email: string
  features: any
  versionCode?: number
}

type Plus = {
  runtime: {
    appid: string
    getProperty: (id: string, callback: (wgtinfo: WgtInfo) => void) => void
  }
  nativeUI: {
    confirm: (
      msg: string,
      cb: (e: { index: number }) => void,
      title: string,
      btns: string[],
    ) => void
    toast: (msg: string) => void
  }
}

// 响应式数据
const appVersion = ref('')
const versionCode = ref('')
const appId = ref('')
const isChecking = ref(false)
const autoCheck = ref(true)

// 获取应用信息
const getAppInfo = () => {
  execPlus((plus: Plus) => {
    plus.runtime.getProperty(plus.runtime.appid, (wgtinfo: WgtInfo) => {
      console.log('应用信息:', wgtinfo)
      appVersion.value = wgtinfo.version
      versionCode.value = wgtinfo.versionCode?.toString() || ''
      appId.value = wgtinfo.appid
    })
  }).catch((e) => {
    console.log('无法获取应用信息，当前不在5+App环境中', e)
  })
}

// 手动检查更新
const checkUpdate = async () => {
  if (isChecking.value) return

  isChecking.value = true

  try {
    console.log('开始手动检查更新...')

    // 先检查版本
    const result = await checkVersion({
      manifestUrl: `http://42.192.51.159:8866/manifest.json?t=${Date.now()}`,
      silent: false,
    })

    if (result.hasNewVersion) {
      console.log(`发现新版本: ${result.version}`)

      // 在5+App环境中显示更新提示
      if (typeof window !== 'undefined' && (window as any).plus) {
        const plusObj = (window as any).plus as Plus
        plusObj.nativeUI.confirm(
          `发现新版本 ${result.version}\n是否立即下载并安装？`,
          (event: { index: number }) => {
            if (event.index === 0) {
              // 用户选择更新，导入upgrade函数并执行
              import('@ombro/h5plus').then(({ upgrade }) => {
                upgrade({
                  manifestUrl: `http://42.192.51.159:8866/manifest.json?t=${Date.now()}`,
                  behavior: 'restart',
                }).catch((error: Error) => {
                  console.error('更新失败:', error)
                  plusObj.nativeUI.toast('更新失败，请稍后重试')
                })
              })
            }
          },
          '发现新版本',
          ['立即更新', '稍后提醒'],
        )
      } else {
        // 开发环境提示
        alert(`发现新版本: ${result.version}`)
      }
    } else {
      // 显示已是最新版本
      if (typeof plus !== 'undefined') {
        plus.nativeUI.toast('当前已是最新版本')
      } else {
        alert('当前已是最新版本')
      }
    }
  } catch (error) {
    console.error('检查更新失败:', error)
    if (typeof plus !== 'undefined') {
      plus.nativeUI.toast('检查更新失败，请检查网络连接')
    } else {
      alert('检查更新失败，请检查网络连接')
    }
  } finally {
    isChecking.value = false
  }
}

// 页面加载时获取应用信息
onMounted(() => {
  getAppInfo()
})
</script>

<style scoped>
.settings {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 20px 0;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-bottom: 32px;
  text-align: center;
}

.settings-section {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 16px;
  border-bottom: 1px solid #eee;
  padding-bottom: 8px;
}

/* 版本信息样式 */
.version-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.version-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
}

.label {
  color: #666;
  font-size: 16px;
}

.value {
  color: #333;
  font-weight: 500;
  font-size: 16px;
}

/* 更新按钮样式 */
.update-section {
  text-align: center;
}

.update-btn {
  width: 200px;
  padding: 12px 24px;
  font-size: 16px;
  margin-bottom: 12px;
}

.update-desc {
  color: #666;
  font-size: 14px;
  margin: 0;
}

/* 设置项样式 */
.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
}

.setting-label {
  color: #333;
  font-size: 16px;
}

/* 开关样式 */
.switch {
  position: relative;
  display: inline-block;
  width: 48px;
  height: 24px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: 0.3s;
  border-radius: 24px;
}

.slider:before {
  position: absolute;
  content: '';
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: 0.3s;
  border-radius: 50%;
}

input:checked + .slider {
  background-color: #007aff;
}

input:checked + .slider:before {
  transform: translateX(24px);
}

/* 按钮基础样式 */
.btn {
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.btn-primary {
  background-color: #007aff;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #0056cc;
}

.btn-primary:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

/* 移动端适配 */
@media screen and (max-width: 767px) {
  .settings {
    padding: 16px 0;
  }

  .settings-section {
    margin: 0 16px 16px 16px;
    padding: 16px;
  }

  .page-title {
    font-size: 20px;
    margin-bottom: 24px;
  }

  .section-title {
    font-size: 16px;
  }

  .version-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

  .update-btn {
    width: 100%;
  }
}
</style>
