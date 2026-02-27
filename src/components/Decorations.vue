<script setup lang="ts">
import { onMounted } from 'vue'
onMounted(() => {
  const container = document.getElementById('decorations')
  if (!container) return
  for (let i = 0; i < 18; i++) {
    const star = document.createElement('div')
    star.textContent = '⭐'
    star.className = 'floating twinkle'
    star.style.left = Math.random() * 100 + 'vw'
    star.style.top = Math.random() * 80 + 'vh'
    star.style.animationDelay = Math.random() * 2 + 's'
    container.appendChild(star)
  }
  for (let i = 0; i < 22; i++) {
    const bubble = document.createElement('div')
    bubble.className = 'bubble'
    bubble.style.left = Math.random() * 100 + 'vw'
    bubble.style.bottom = '-10vh'
    const size = 6 + Math.random() * 18
    bubble.style.width = size + 'px'
    bubble.style.height = size + 'px'
    bubble.style.animationDelay = Math.random() * 10 + 's'
    bubble.style.animationDuration = 10 + Math.random() * 8 + 's'
    container.appendChild(bubble)
  }
})
</script>

<template>
  <div id="decorations" style="position:fixed; inset:0; z-index:-1;"></div>
</template>
