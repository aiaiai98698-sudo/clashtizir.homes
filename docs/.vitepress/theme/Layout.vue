<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { onMounted, onUnmounted, ref } from 'vue'

const { Layout } = DefaultTheme
const progress = ref(0)
const showFloat = ref(false)

function updateProgress() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  const docEl = document.documentElement
  const total = docEl.scrollHeight - window.innerHeight
  if (total <= 120) {
    progress.value = 0
    showFloat.value = false
    return
  }
  const pct = Math.max(0, Math.min(100, (window.scrollY / total) * 100))
  progress.value = Math.round(pct * 10) / 10
  showFloat.value = window.scrollY > 560
}

function scrollTop() {
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

onMounted(() => {
  updateProgress()
  window.addEventListener('scroll', updateProgress, { passive: true })
  window.addEventListener('resize', updateProgress, { passive: true })
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', updateProgress)
    window.removeEventListener('resize', updateProgress)
  }
})
</script>

<template>
  <div class="ct-progress-track" aria-hidden="true">
    <div class="ct-progress-bar" :style="{ width: `${progress}%` }"></div>
  </div>
  <Layout />
  <div v-show="showFloat" class="ct-float-dock" aria-label="快捷阅读导航">
    <a href="/tools/plan-matcher/" class="ct-float-btn" title="预算选择器">选套餐</a>
    <a href="/brands/guangsuyun/" class="ct-float-btn ct-float-primary" title="光速云万字实测">光速云</a>
    <button type="button" class="ct-float-btn" @click="scrollTop" title="返回顶部">↑ 顶部</button>
  </div>
</template>

<style scoped>
.ct-progress-track {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 2.5px;
  z-index: 60;
  background: transparent;
  pointer-events: none;
}

.ct-progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #1d4ed8 0%, #0f766e 100%);
  transition: width 0.08s linear;
}

.ct-float-dock {
  position: fixed;
  right: 18px;
  bottom: 22px;
  z-index: 35;
  display: flex;
  gap: 6px;
  padding: 5px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid #cbd5e1;
  box-shadow: 0 10px 28px -10px rgba(15, 23, 42, 0.22);
  backdrop-filter: blur(8px);
}

.ct-float-btn {
  display: inline-flex;
  align-items: center;
  padding: 5px 11px;
  border-radius: 999px;
  border: none;
  background: #f1f5f9;
  color: #0f172a;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none !important;
  cursor: pointer;
}

.ct-float-btn:hover {
  background: #e2e8f0;
  color: #1d4ed8;
}

.ct-float-primary {
  background: #1d4ed8;
  color: #ffffff !important;
}

.ct-float-primary:hover {
  background: #1e40af;
  color: #ffffff !important;
}

@media (max-width: 640px) {
  .ct-float-dock {
    right: 12px;
    bottom: 14px;
  }
}
</style>
