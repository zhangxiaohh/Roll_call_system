<script setup lang="ts">
import UploadArea from './components/UploadArea.vue'
import RandomPicker from './components/RandomPicker.vue'
import HistoryList from './components/HistoryList.vue'
import SettingsPanel from './components/SettingsPanel.vue'
import Decorations from './components/Decorations.vue'
</script>

<template>
  <Decorations />
  <div class="navbar">
    <div class="rainbow-text" style="font-size:22px; font-weight:900">🎯 快乐课堂点名系统</div>
    <SettingsPanel />
  </div>
  <div class="main">
    <div class="card section">
      <div class="section-head"><span>🗂</span><span class="section-title">导入学生名单</span></div>
      <UploadArea />
    </div>
    <div class="card section">
      <div class="section-head"><span>🔀</span><span class="section-title">随机点名</span></div>
      <RandomPicker />
    </div>
    <div class="card section">
      <div class="section-head"><span>🌟</span><span class="section-title">今日英雄榜</span></div>
      <HistoryList />
    </div>
  </div>
  <div class="footer">
    📚 快乐课堂点名系统 · 让课堂充满期待与欢笑
  </div>
</template>

<style scoped></style>
