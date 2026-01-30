<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import AddDialog from './components/add.vue'
import { http } from './api/http'

type Book = {
  id: number
  name: string
  author: string
  category: string
  remark: string
}

const keyword = ref('')
const allData = ref<Book[]>([])
const total = ref(0)

const pageSize = ref(8)
const currentPage = ref(1)
const showAdd = ref(false)
const editing = ref<Book | null>(null)
const dialogMode = ref<'create' | 'edit'>('create')

const pagedData = computed(() => allData.value)

const resetDialog = () => {
  editing.value = null
  dialogMode.value = 'create'
}

const openCreate = () => {
  resetDialog()
  showAdd.value = true
}

const openEdit = (row: Book) => {
  dialogMode.value = 'edit'
  editing.value = { ...row }
  showAdd.value = true
}

const handleSubmit = (payload: Partial<Book>) => {
  if (dialogMode.value === 'edit' && payload.id != null) {
    updateBook(payload as Book)
  } else {
    createBook(payload as Book)
  }
}

const handleDelete = (row: Book) => {
  ElMessageBox.confirm(`确定删除《${row.name}》吗？`, '删除确认', {
    type: 'warning',
    confirmButtonText: '删除',
    cancelButtonText: '取消'
  })
    .then(() => {
      return deleteBook(row.id)
    })
    .then(() => {
      ElMessage.success('已删除')
      if ((currentPage.value - 1) * pageSize.value >= total.value) {
        currentPage.value = Math.max(1, currentPage.value - 1)
      }
      fetchBooks()
    })
    .catch(() => {})
}

const loading = ref(false)
const errorMsg = ref('')

const fetchBooks = async () => {
  loading.value = true
  errorMsg.value = ''
  try {
    const { data } = await http.get('/books', {
      params: {
        page: currentPage.value,
        pageSize: pageSize.value,
        keyword: keyword.value.trim()
      }
    })
    allData.value = data.data.items
    total.value = data.data.total
  } catch (err: any) {
    errorMsg.value = err.message || '加载失败'
    ElMessage.error(errorMsg.value)
  } finally {
    loading.value = false
  }
}

const createBook = async (payload: Book) => {
  try {
    await http.post('/books', payload)
    ElMessage.success('已新增书目')
    currentPage.value = 1
    fetchBooks()
  } catch (err: any) {
    ElMessage.error(err.message)
  } finally {
    resetDialog()
    showAdd.value = false
  }
}

const updateBook = async (payload: Book) => {
  try {
    await http.put(`/books/${payload.id}`, payload)
    ElMessage.success('已更新书目')
    fetchBooks()
  } catch (err: any) {
    ElMessage.error(err.message)
  } finally {
    resetDialog()
    showAdd.value = false
  }
}

const deleteBook = async (id: number) => {
  await http.delete(`/books/${id}`)
}

onMounted(() => {
  fetchBooks()
})
</script>

<template>
  <div class="page">
    <div class="backdrop">
      <span class="blob blob-a"></span>
      <span class="blob blob-b"></span>
      <span class="grid-overlay"></span>
    </div>

    <div class="shell">
      <header class="hero">
        <div class="hero-copy">
          <p class="eyebrow">书目管理</p>
          <h1>精准检索，优雅呈现</h1>
          <p class="lede">
            通过关键词快速过滤书目，保持藏书信息的干净与可用。
          </p>
        </div>

        <div class="controls">
          <el-input
            v-model="keyword"
            clearable
            placeholder="输入关键词：书名、作者或分类"
            class="search-input"
          />
          <div class="actions">
            <el-button type="primary" class="btn-strong" @click="currentPage=1; fetchBooks()">查询</el-button>
            <el-button class="btn-ghost" @click="openCreate">新增</el-button>
          </div>
        </div>
      </header>

      <section class="panel">
        <div class="panel-head">
          <div>
            <p class="eyebrow subtle">当前列表</p>
            <h2>藏书总览</h2>
          </div>
          <div class="chip">共 {{ total }} 条记录</div>
        </div>

        <el-table
          :data="pagedData"
          style="width: 100%"
          stripe
          border
          height="420"
          empty-text="暂无数据，试试新增或调整搜索关键字。"
          v-loading="loading"
        >
          <el-table-column prop="name" label="名称" />
          <el-table-column prop="author" label="作者" />
          <el-table-column prop="category" label="类别" />
          <el-table-column prop="remark" label="备注" />
          <el-table-column label="操作" width="150">
            <template #default="scope">
              <el-button text type="primary" size="small" @click="openEdit(scope.row)">编辑</el-button>
              <el-button text type="danger" size="small" @click="handleDelete(scope.row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>

        <div class="pagination">
          <el-pagination
            background
            layout="prev, pager, next"
            :current-page="currentPage"
            :page-size="pageSize"
            :total="total"
            @current-change="(p:number)=>{ currentPage = p; fetchBooks() }"
          />
        </div>
      </section>
    </div>
  </div>
  <AddDialog
    v-model="showAdd"
    :record="editing"
    :mode="dialogMode"
    @submit="handleSubmit"
  />
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Epilogue:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap');

.page {
  min-height: 100vh;
  background: radial-gradient(circle at 20% 20%, #eef2ff 0, transparent 32%),
    radial-gradient(circle at 82% 10%, #fff5e4 0, transparent 30%),
    linear-gradient(120deg, #0f172a, #0b1c30 60%, #0f172a);
  color: #0c1729;
  position: relative;
  overflow: hidden;
  font-family: 'Epilogue', 'Segoe UI', sans-serif;
}

.backdrop {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.blob {
  position: absolute;
  filter: blur(60px);
  opacity: 0.45;
}

.blob-a {
  width: 320px;
  height: 320px;
  background: #86efac;
  top: -40px;
  left: -60px;
}

.blob-b {
  width: 380px;
  height: 380px;
  background: #fde68a;
  bottom: -120px;
  right: -80px;
}

.grid-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.08) 1px,
      transparent 1px
    ),
    linear-gradient(180deg, rgba(255, 255, 255, 0.08) 1px, transparent 1px);
  background-size: 120px 120px;
  opacity: 0.35;
}

.shell {
  max-width: 1120px;
  margin: 0 auto;
  padding: 52px 22px 64px;
  position: relative;
  z-index: 1;
}

.hero {
  background: rgba(255, 255, 255, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.7);
  box-shadow: 0 24px 60px rgba(7, 12, 34, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(16px);
  border-radius: 26px;
  padding: 28px 28px 30px;
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  align-items: center;
  gap: 24px;
}

.hero-copy h1 {
  margin: 6px 0 8px;
  font-family: 'Fraunces', 'Times New Roman', serif;
  font-size: 32px;
  color: #0b1c30;
  letter-spacing: -0.3px;
}

.lede {
  margin: 0;
  color: #4b5563;
  max-width: 36ch;
  line-height: 1.6;
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.18em;
  font-size: 12px;
  color: #0ea47a;
  margin: 0;
  font-weight: 600;
}

.eyebrow.subtle {
  color: #64748b;
}

.controls {
  display: grid;
  gap: 12px;
  align-items: center;
}

.search-input :deep(.el-input__wrapper) {
  background: #f8fafc;
  border-radius: 14px;
  box-shadow: inset 0 0 0 1px #e2e8f0;
  padding: 0 14px;
  transition: box-shadow 0.25s ease, transform 0.25s ease;
}

.search-input :deep(.el-input__wrapper.is-focus) {
  box-shadow: inset 0 0 0 2px #0ea47a, 0 12px 30px rgba(14, 164, 122, 0.15);
  transform: translateY(-1px);
}

.actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(120px, 1fr));
  gap: 10px;
}

.btn-strong {
  --el-button-text-color: #0b1c30;
  --el-button-bg-color: #a7f3d0;
  --el-button-hover-bg-color: #7be0b2;
  --el-button-border-color: transparent;
  font-weight: 700;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(14, 164, 122, 0.22);
}

.btn-ghost {
  --el-button-text-color: #0b1c30;
  --el-button-border-color: #cbd5e1;
  --el-button-hover-border-color: #0ea47a;
  border-radius: 12px;
  background: #ffffffaa;
  font-weight: 600;
}

.panel {
  margin-top: 28px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 24px;
  padding: 22px 22px 28px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 20px 50px rgba(8, 15, 35, 0.18);
  backdrop-filter: blur(10px);
}

.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

.panel-head h2 {
  margin: 4px 0 0;
  font-size: 22px;
  color: #0b1c30;
}

.chip {
  border-radius: 999px;
  padding: 8px 14px;
  background: linear-gradient(120deg, #0ea47a, #a7f3d0);
  color: #0b1c30;
  font-weight: 700;
  box-shadow: 0 10px 20px rgba(14, 164, 122, 0.25);
}

:deep(.el-table) {
  --el-table-border: #e5e7eb;
  --el-table-row-hover-bg-color: #f0fdf4;
  --el-table-header-text-color: #0b1c30;
  --el-table-header-bg-color: #f8fafc;
  border-radius: 16px;
  overflow: hidden;
}

:deep(.el-table th) {
  font-weight: 700;
  font-size: 14px;
}

:deep(.el-table__inner-wrapper) {
  border-radius: 16px;
}

:deep(.el-table__body-wrapper) {
  background: #ffffff;
}

:deep(.el-table .cell) {
  font-size: 14px;
  color: #1f2937;
}

.pagination {
  display: flex;
  justify-content: flex-end;
  padding: 14px 2px 0;
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
  }

  .actions {
    grid-template-columns: 1fr;
  }

  .panel {
    padding: 18px;
  }
}
</style>
