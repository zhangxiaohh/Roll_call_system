import { defineStore } from 'pinia'

export type ResultTag = 'correct' | 'effort'

export interface HistoryItem {
  name: string
  time: string
  result: ResultTag
}

export const useRosterStore = defineStore('roster', {
  state: () => ({
    names: [] as string[],
    remaining: [] as string[],
    rollingName: '' as string,
    selectedName: '' as string,
    history: [] as HistoryItem[],
    positivePhrases: [
      '你真是个小天才！',
      '太棒了，继续保持！',
      '精彩回答，点赞！',
      '超级厉害！',
      '优秀！给你一颗星！',
    ] as string[],
    encouragingPhrases: [
      '没关系，下次一定可以的！',
      '继续加油，你可以的！',
      '勇敢尝试，值得表扬！',
      '今天学到很多，棒！',
      '坚持就会成功！',
    ] as string[],
    darkMode: false as boolean,
  }),
  getters: {
    hasRoster: (s) => s.names.length > 0,
    latestHistory: (s) => (s.history.length ? s.history[0] : null),
    allPicked: (s) => s.remaining.length === 0 && s.names.length > 0,
  },
  actions: {
    setRoster(names: string[]) {
      const clean = Array.from(
        new Set(
          names
            .map((n) => (typeof n === 'string' ? n.trim() : ''))
            .filter((n) => n.length > 0),
        ),
      )
      this.names = clean
      this.remaining = [...clean]
      this.selectedName = ''
      this.rollingName = ''
      this.history = []
    },
    resetRound() {
      this.remaining = [...this.names]
      this.selectedName = ''
      this.rollingName = ''
    },
    pickRandom() {
      if (this.remaining.length === 0) return ''
      const idx = Math.floor(Math.random() * this.remaining.length)
      const name = this.remaining[idx] ?? ''
      this.remaining.splice(idx, 1)
      this.selectedName = name
      return name
    },
    recordResult(result: ResultTag) {
      if (!this.selectedName) return
      const time = new Date()
        .toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      const item: HistoryItem = { name: this.selectedName, time, result }
      this.history.unshift(item)
    },
    setDarkMode(v: boolean) {
      this.darkMode = v
      const root = document.documentElement
      root.dataset.theme = v ? 'dark' : 'light'
    },
    setPositivePhrases(arr: string[]) {
      this.positivePhrases = arr.filter((s) => s.trim().length > 0)
    },
    setEncouragingPhrases(arr: string[]) {
      this.encouragingPhrases = arr.filter((s) => s.trim().length > 0)
    },
  },
})
