<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import UploadArea from './components/UploadArea.vue'
import RandomPicker from './components/RandomPicker.vue'
import HistoryList from './components/HistoryList.vue'
import SettingsPanel from './components/SettingsPanel.vue'
import Decorations from './components/Decorations.vue'
const pickerSection = ref<HTMLElement | null>(null)
const sidebarHeight = ref(0)
let ro: ResizeObserver | null = null
onMounted(() => {
  if (pickerSection.value) {
    ro = new ResizeObserver(() => {
      sidebarHeight.value = pickerSection.value!.offsetHeight
    })
    ro.observe(pickerSection.value)
    sidebarHeight.value = pickerSection.value.offsetHeight
  }
})
onBeforeUnmount(() => {
  if (ro) ro.disconnect()
})
</script>

<template>
  <Decorations />
  <div class="navbar">
    <div class="rainbow-text" style="font-size:22px; font-weight:900">🎯 快乐课堂点名系统</div>
    <SettingsPanel />
  </div>
  <div class="main">
    <div class="grid3">
      <div
        class="card section"
        :style="{
          height: sidebarHeight ? sidebarHeight + 'px' : undefined,
          display: 'flex',
          flexDirection: 'column'
        }"
      >
        <div class="section-head"><span>🗂</span><span class="section-title">导入学生名单</span></div>
        <div style="flex:1; overflow:auto;"><UploadArea /></div>
      </div>
      <div class="card section" ref="pickerSection" :style="{ minHeight: '70vh' }">
        <div class="section-head"><span>🔀</span><span class="section-title">随机点名</span></div>
        <RandomPicker />
      </div>
      <div class="sticky">
        <HistoryList :height="sidebarHeight" />
      </div>
    </div>
  </div>
  <div class="footer">
    📚 快乐课堂点名系统 · 让课堂充满期待与欢笑
  </div>
</template>

<style scoped></style>
