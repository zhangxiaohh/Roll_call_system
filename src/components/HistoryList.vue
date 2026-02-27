<script setup lang="ts">
import { useRosterStore } from '@/stores/roster'
const store = useRosterStore()
</script>

<template>
  <div class="card" style="padding: 16px; max-height: 60vh; overflow: auto;">
    <div style="display:flex;align-items:center;justify-content:space-between;">
      <div style="font-weight:900" class="rainbow-text">🌟 今日英雄榜</div>
      <div style="opacity:.75">共 {{ store.history.length }} 条</div>
    </div>
    <div v-if="!store.history.length" style="opacity:.8;margin-top:8px;">暂无记录</div>
    <div v-else style="margin-top:8px; display:grid; gap:8px;">
      <div
        v-for="(h, i) in store.history"
        :key="h.time + h.name + i"
        class="card"
        :style="{
          padding: '10px 12px',
          border: i === 0 ? '2px solid var(--accent)' : '1px solid transparent'
        }"
      >
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <div style="font-weight:700">{{ h.name }}</div>
          <div>
            <span v-if="h.result==='correct'" class="tag tag-green">回答正确</span>
            <span v-else class="tag tag-orange">继续努力</span>
          </div>
        </div>
        <div style="opacity:.7;font-size:12px;margin-top:4px;">时间：{{ h.time }}</div>
      </div>
    </div>
  </div>
</template>
