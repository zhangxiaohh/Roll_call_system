<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRosterStore } from '@/stores/roster'

const store = useRosterStore()
const show = ref(false)
const positive = ref([...store.positivePhrases])
const encouraging = ref([...store.encouragingPhrases])
watch(show, (v) => {
  if (v) {
    positive.value = [...store.positivePhrases]
    encouraging.value = [...store.encouragingPhrases]
  }
})
function save() {
  store.setPositivePhrases(positive.value)
  store.setEncouragingPhrases(encouraging.value)
  show.value = false
}
function toggleTheme() {
  store.setDarkMode(!store.darkMode)
}
</script>

<template>
  <div>
    <div style="display:flex; gap:8px;">
      <button class="btn" @click="toggleTheme">{{ store.darkMode ? '切换明亮' : '切换暗黑' }}</button>
      <button class="btn" @click="show = true">设置</button>
    </div>
    <div v-if="show" class="card" style="position:fixed; inset:auto 0 0 auto; right:24px; bottom:24px; width:360px; padding:16px; z-index:20;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div class="rainbow-text" style="font-weight:900">⚙️ 个性化设置</div>
        <button class="btn" @click="show=false">关闭</button>
      </div>
      <div style="margin-top:10px;">
        <div style="font-weight:700;margin-bottom:6px;">表扬语录</div>
        <div style="display:grid; gap:6px;">
          <input v-for="(p,i) in positive" :key="'p'+i" v-model="positive[i]" class="card" style="padding:8px;border:none;"/>
          <button class="btn" @click="positive.push('')">添加</button>
        </div>
      </div>
      <div style="margin-top:10px;">
        <div style="font-weight:700;margin-bottom:6px;">鼓励语录</div>
        <div style="display:grid; gap:6px;">
          <input v-for="(p,i) in encouraging" :key="'e'+i" v-model="encouraging[i]" class="card" style="padding:8px;border:none;"/>
          <button class="btn" @click="encouraging.push('')">添加</button>
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px;">
        <button class="btn" @click="show=false">取消</button>
        <button class="btn btn-primary" @click="save">保存</button>
      </div>
    </div>
  </div>
</template>
