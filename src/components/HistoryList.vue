<script setup lang="ts">
import { useRosterStore } from '@/stores/roster'
const store = useRosterStore()
const props = defineProps<{ height?: number }>()
function colorFor(name: string) {
  let h = 0
  for (let i = 0; i < name.length; i++) h = (h << 5) - h + name.charCodeAt(i)
  const hue = Math.abs(h) % 360
  return `hsl(${hue},70%,60%)`
}
</script>

<template>
  <div
    class="card"
    :style="{
      padding: '16px',
      height: props.height ? props.height + 'px' : undefined,
      maxHeight: props.height ? undefined : '60vh',
      overflow: 'auto'
    }"
  >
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
          <div style="display:flex;align-items:center;gap:10px;">
            <div
              :style="{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                fontWeight: 900,
                color: '#fff',
                background: colorFor(h.name)
              }"
            >
              {{ h.name.slice(0,1).toUpperCase() }}
            </div>
            <div style="font-weight:700">{{ h.name }}</div>
          </div>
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
