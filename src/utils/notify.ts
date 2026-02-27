type Kind = 'success' | 'error' | 'info'

export function notify(kind: Kind, msg: string) {
  const wrap = document.createElement('div')
  wrap.style.position = 'fixed'
  wrap.style.left = '50%'
  wrap.style.top = '-80px'
  wrap.style.transform = 'translateX(-50%)'
  wrap.style.zIndex = '100'
  wrap.style.transition = 'top .3s ease'
  wrap.className = 'card'
  wrap.style.padding = '10px 16px'
  wrap.style.display = 'flex'
  wrap.style.alignItems = 'center'
  wrap.style.gap = '8px'
  const icon = kind === 'success' ? '✅' : kind === 'error' ? '❌' : '💡'
  const color = kind === 'success' ? 'var(--green)' : kind === 'error' ? '#ef4444' : 'var(--blue)'
  const i = document.createElement('span')
  i.textContent = icon
  const t = document.createElement('span')
  t.textContent = msg
  t.style.color = color
  t.style.fontWeight = '700'
  wrap.appendChild(i)
  wrap.appendChild(t)
  document.body.appendChild(wrap)
  setTimeout(() => (wrap.style.top = '16px'), 10)
  setTimeout(() => {
    wrap.style.top = '-80px'
    setTimeout(() => wrap.remove(), 300)
  }, 1600)
}
