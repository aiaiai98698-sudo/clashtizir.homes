<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'

interface NavChild {
  text: string
  link: string
}

interface NavGroupItem {
  text: string
  link?: string
  activeMatch?: string
  items: NavChild[]
}

const props = defineProps<{
  item: NavGroupItem
}>()

const { page } = useData()
const open = ref(false)

const primaryLink = computed(() => props.item.link || props.item.items?.[0]?.link || '/')

const isGroupActive = computed(() => {
  const cur = '/' + page.value.relativePath.replace(/index\.md$/, '').replace(/\.md$/, '/')
  if (primaryLink.value !== '/' && cur.startsWith(primaryLink.value)) return true
  return (props.item.items || []).some((child) => child.link && cur === child.link)
})
</script>

<template>
  <div
    class="ct-nav-group"
    :class="{ open, active: isGroupActive }"
    @mouseenter="open = true"
    @mouseleave="open = false"
    @focusin="open = true"
    @focusout="open = false"
  >
    <a :href="primaryLink" class="ct-nav-link" :aria-expanded="open">
      <span>{{ item.text }}</span>
      <span class="ct-nav-caret" aria-hidden="true">▾</span>
    </a>
    <div class="ct-nav-dropdown" role="menu">
      <a
        v-for="child in item.items"
        :key="child.link"
        :href="child.link"
        class="ct-nav-drop-item"
        role="menuitem"
        @click="open = false"
      >
        {{ child.text }}
      </a>
    </div>
  </div>
</template>

<style scoped>
.ct-nav-group {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: var(--vp-nav-height);
}

.ct-nav-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 0 11px;
  height: var(--vp-nav-height);
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.18s ease;
}

@media (max-width: 1120px) {
  .ct-nav-link {
    padding: 0 7px;
    font-size: 13px;
    gap: 2px;
  }
}

@media (max-width: 960px) {
  .ct-nav-link {
    padding: 0 5px;
    font-size: 12.5px;
  }
}

.ct-nav-group.active .ct-nav-link,
.ct-nav-link:hover {
  color: var(--vp-c-brand-1);
}

.ct-nav-caret {
  font-size: 11px;
  opacity: 0.65;
  transition: transform 0.18s ease;
}

.ct-nav-group.open .ct-nav-caret {
  transform: rotate(180deg);
}

.ct-nav-dropdown {
  position: absolute;
  top: calc(var(--vp-nav-height) - 8px);
  right: 0;
  min-width: 232px;
  padding: 10px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-border);
  background: #ffffff;
  box-shadow: 0 14px 32px -10px rgba(15, 23, 42, 0.16);
  opacity: 0;
  visibility: hidden;
  transform: translateY(4px);
  transition: opacity 0.16s ease, transform 0.16s ease, visibility 0.16s ease;
  z-index: 40;
}

.ct-nav-group.open .ct-nav-dropdown {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.ct-nav-drop-item {
  display: block;
  padding: 7px 11px;
  border-radius: 7px;
  font-size: 13.5px;
  font-weight: 500;
  color: #334155;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.ct-nav-drop-item:hover {
  background: #f1f5f9;
  color: #1d4ed8;
}
</style>
