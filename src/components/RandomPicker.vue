<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRosterStore } from '@/stores/roster'
import { notify } from '@/utils/notify'

const store = useRosterStore()
const running = ref(false)
let timer: number | null = null
const showModal = ref(false)

function start() {
  if (!store.hasRoster) return
  store.resetRound()
  running.value = true
  timer = window.setInterval(() => {
    const idx = Math.floor(Math.random() * store.remaining.length)
    store.rollingName = store.remaining[idx] ?? ''
    const el = document.getElementById('rolling-name')
    if (el) {
      el.classList.remove('flip')
      void el.offsetWidth
      el.classList.add('flip')
    }
  }, 80)
  notify('info', '随机点名开始')
}
function stop() {
  if (!running.value) return
  running.value = false
  if (timer) { clearInterval(timer); timer = null }
  const name = store.pickRandom()
  const el = document.getElementById('selected-name')
  if (el) {
    el.classList.remove('jelly')
    void el.offsetWidth
    el.classList.add('jelly')
  }
  shineEffect()
  notify('info', '随机点名停止')
}
function shineEffect() {
  const el = document.getElementById('selected-wrap')
  if (!el) return
  el.classList.add('shine')
  setTimeout(() => el.classList.remove('shine'), 1600)
}
function showSuccess() {
  store.recordResult('correct')
  celebrate()
  notify('success', '已记录：回答正确')
}
function showEncourage() {
  store.recordResult('effort')
  encourage()
  notify('info', '已记录：继续努力')
}
function closeModal() {
  showModal.value = false
}
function openModal() {
  if (!store.selectedName) return
  showModal.value = true
}
function celebrate() {
  for (let i = 0; i < 60; i++) {
    const d = document.createElement('div')
    d.className = 'confetti'
    d.style.left = Math.random() * 100 + 'vw'
    d.style.top = -Math.random() * 20 + 'vh'
    d.style.background = `hsl(${Math.random() * 360}, 90%, 60%)`
    d.style.transform = `translateY(-20px) rotate(${Math.random() * 180}deg)`
    document.body.appendChild(d)
    setTimeout(() => d.remove(), 2000)
  }
  for (let i = 0; i < 12; i++) {
    const s = document.createElement('div')
    s.className = 'starfall'
    s.textContent = '🌟'
    s.style.left = Math.random() * 100 + 'vw'
    s.style.top = '-10vh'
    s.style.animation = 'drop 2.2s ease-out forwards'
    document.body.appendChild(s)
    setTimeout(() => s.remove(), 2400)
  }
}
function encourage() {
  for (let i = 0; i < 24; i++) {
    const h = document.createElement('div')
    h.className = 'heart'
    const icons = ['💖','💗','💝','💞'] as const
    const icon = icons[Math.floor(Math.random() * icons.length)] ?? '💖'
    h.textContent = icon
    h.style.left = Math.random() * 100 + 'vw'
    h.style.bottom = '-10vh'
    document.body.appendChild(h)
    setTimeout(() => h.remove(), 2400)
  }
}
onMounted(() => {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && timer) {
      clearInterval(timer)
      timer = null
      running.value = false
    }
  })
})
onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div style="display:flex;flex-direction:column;height:100%;">
    <div style="text-align:center; display:flex; flex-direction:column; flex:1;">
      <div class="dashed dashed-lg" id="selected-wrap" style="margin-bottom:10px; flex:1;">
        <div id="selected-name" style="font-size:64px;font-weight:900;">
          <template v-if="store.hasRoster">
            <span v-if="store.selectedName">{{ store.selectedName }}</span>
            <span v-else id="rolling-name" class="rainbow-text" style="opacity:.85">
              {{ store.rollingName || '开始滚动' }}
            </span>
          </template>
          <template v-else>
            <div style="color:#8a5cff">请先导入学生名单</div>
            <div class="hint">点击下方按钮开始随机点名</div>
          </template>
        </div>
      </div>
      <div style="display:flex; gap:12px; justify-content:center; margin-top:8px;">
        <button class="btn btn-primary" @click="start" :disabled="running || !store.hasRoster">开始</button>
        <button class="btn" @click="stop" :disabled="!running">停止</button>
        <button class="btn" @click="openModal" :disabled="!store.selectedName">评价</button>
        <button class="btn" @click="store.resetRound" :disabled="!store.hasRoster">重置一轮</button>
      </div>
    </div>
    <div
      v-if="store.selectedName && showModal"
      style="position:fixed; inset:0; background:rgba(0,0,0,.35); display:flex; align-items:center; justify-content:center; z-index:1000;"
    >
      <div
        class="card"
        style="width:min(280px, 90vw, 80vh); aspect-ratio:1/1; padding:18px; position:relative; background:#fff; backdrop-filter:none; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px;"
      >
        <button class="btn" @click="closeModal" style="position:absolute; right:12px; top:12px;">关闭</button>
        <div style="text-align:center; font-size:20px; font-weight:900;">
          请评价：{{ store.selectedName }}
        </div>
        <div style="display:flex; gap:12px; justify-content:center;">
          <button class="btn btn-green" @click="showSuccess">回答正确 ✅</button>
          <button class="btn btn-orange" @click="showEncourage">需要努力 💪</button>
        </div>
        <div style="text-align:center">
          <div v-if="store.history[0]?.result === 'correct'" class="card" style="padding:12px">
            {{ store.positivePhrases[Math.floor(Math.random()*store.positivePhrases.length)] }}
          </div>
          <div v-else-if="store.history[0]?.result === 'effort'" class="card" style="padding:12px">
            {{ store.encouragingPhrases[Math.floor(Math.random()*store.encouragingPhrases.length)] }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
