<script setup lang="ts">
import { ref } from 'vue'
import * as XLSX from 'xlsx'
import { useRosterStore } from '@/stores/roster'
import { notify } from '@/utils/notify'

const store = useRosterStore()
const dragging = ref(false)
const fileName = ref('')
const columns = ref<string[]>([])
const previewRows = ref<string[][]>([])
const fullRows = ref<string[][]>([])
const showPreview = ref(false)
const selectedColumn = ref<number | null>(null)

function onDrop(e: DragEvent) {
  e.preventDefault()
  dragging.value = false
  const files = e.dataTransfer?.files
  if (!files || !files.length) return
  handleFile(files[0]!)
}
function onChange(e: Event) {
  const input = e.target as HTMLInputElement
  if (!input.files || !input.files.length) return
  handleFile(input.files[0]!)
}
function prevent(e: DragEvent) {
  e.preventDefault()
  dragging.value = true
}
function leave() {
  dragging.value = false
}
function removeFile() {
  fileName.value = ''
  columns.value = []
  previewRows.value = []
  selectedColumn.value = null
  store.setRoster([])
}
function handleFile(file: File) {
  fileName.value = file.name
  const reader = new FileReader()
  reader.onload = () => {
    const data = new Uint8Array(reader.result as ArrayBuffer)
    const workbook = XLSX.read(data, { type: 'array' })
    const sheet = workbook.SheetNames[0]
    if (!sheet) { notify('error', '工作簿为空'); return }
    const ws = workbook.Sheets[sheet]
    if (!ws) { notify('error', '未找到工作表'); return }
    const json = XLSX.utils.sheet_to_json(ws, { header: 1 }) as (string | number | null)[][]
    const rows = json.map((r) => r.map((c) => (c == null ? '' : String(c))))
    fullRows.value = rows
    previewRows.value = rows.slice(0, 5)
    const width = rows.reduce((max, r) => Math.max(max, r.length), 0)
    columns.value = Array.from({ length: width }, (_, i) => `第${i + 1}列`)
    selectedColumn.value = rows[0]?.length ? 0 : null
    notify('info', '文件解析完成，请选择姓名列')
    showPreview.value = true
  }
  reader.readAsArrayBuffer(file)
}
function confirmColumn() {
  if (selectedColumn.value == null) return
  const col = selectedColumn.value
  const source = fullRows.value.length ? fullRows.value : previewRows.value
  const finalNames: string[] = []
  for (const r of source) {
    const v = r[col] ?? ''
    const s = String(v).trim()
    if (s.length) finalNames.push(s)
  }
  if (finalNames.length) {
    store.setRoster(finalNames)
    notify('success', '名单已导入')
    showPreview.value = false
  } else {
    notify('error', '未读取到有效姓名')
  }
}
</script>

<template>
  <div @dragover="prevent" @dragenter="prevent" @dragleave="leave" @drop="onDrop" style="height:100%;">
    <div class="dashed dashed-lg" style="text-align:center; height:100%;">
      <div style="font-size:28px;">📁</div>
      <div style="margin-top:6px">拖放Excel文件到这里，或点击选择文件</div>
      <div class="hint">支持 .xlsx 格式文件</div>
      <div style="margin-top:12px">
        <input type="file" accept=".xlsx" @change="onChange" style="display:none" id="xlsxInput" />
        <label class="btn btn-blue" for="xlsxInput">选择文件</label>
        <button v-if="fileName" class="btn" style="margin-left:8px" @click="removeFile">移除文件</button>
      </div>
      <div v-if="fileName" style="margin-top:8px" class="muted">已选择：{{ fileName }}</div>
    </div>

    <div v-if="columns.length && showPreview" class="card" style="padding:12px; margin-top:12px;">
      <div style="display:grid; gap:10px;">
        <div style="font-weight:700;">请选择姓名所在列：</div>
        <div style="display:flex; gap:8px; align-items:center;">
          <select v-model="selectedColumn" class="btn" style="background:#fff;color:#000; flex:1; min-width:0">
            <option v-for="(c,i) in columns" :key="i" :value="i">{{ c }}</option>
          </select>
          <button class="btn btn-primary" @click="confirmColumn">确认</button>
        </div>
      </div>
      <div style="margin-top:10px">
        <div style="font-weight:700;margin-bottom:6px">预览（前5行）：</div>
        <table style="width:100%;border-collapse:collapse;">
          <tbody>
            <tr v-for="(row,ri) in previewRows" :key="ri">
              <td v-for="(cell,ci) in row" :key="ci" style="border-bottom:1px dashed rgba(255,255,255,.3);padding:6px;">
                {{ cell }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
