<script setup lang="ts">
import { reactive, ref, watch, computed } from 'vue'

const props = defineProps<{
  modelValue: boolean
  record?: {
    id?: number
    name: string
    author: string
    category: string
    remark: string
  } | null
  mode?: 'create' | 'edit'
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'submit', value: {
    id?: number
    name: string
    author: string
    category: string
    remark: string
  }): void
}>()

const formRef = ref()
const form = reactive({
  name: '',
  author: '',
  category: '',
  remark: ''
})

watch(
  () => props.record,
  (val) => {
    if (val) {
      Object.assign(form, val)
    } else {
      Object.assign(form, { name: '', author: '', category: '', remark: '' })
    }
  },
  { immediate: true }
)

const dialogTitle = computed(() =>
  props.mode === 'edit' ? '编辑书目' : '新增图书'
)
const dialogSubtitle = computed(() =>
  props.mode === 'edit'
    ? '更新已有记录，保持信息准确。'
    : '补充核心字段即可快速入库，可随时再编辑补充细节。'
)

const rules = {
  name: [{ required: true, message: '请输入书名', trigger: 'blur' }],
  author: [{ required: true, message: '请输入作者', trigger: 'blur' }],
  category: [{ required: true, message: '请输入类别', trigger: 'blur' }]
}

const close = () => emit('update:modelValue', false)

const handleSubmit = () => {
  formRef.value?.validate((valid: boolean) => {
    if (!valid) return
    emit('submit', { ...form })
    Object.assign(form, { name: '', author: '', category: '', remark: '' })
    close()
  })
}
</script>

<template>
  <el-dialog
    width="520px"
    :model-value="props.modelValue"
    :title="dialogTitle"
    @close="close"
    class="apple-dialog"
  >
    <div class="dialog-shell">
      <header class="dialog-head">
        <div>
          <p class="eyebrow">Library</p>
          <h3>{{ dialogTitle }}</h3>
          <p class="hint">{{ dialogSubtitle }}</p>
        </div>
      </header>

      <el-form
        :model="form"
        :rules="rules"
        ref="formRef"
        label-width="80px"
        class="apple-form"
        :show-message="false"
      >
        <el-form-item label="名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入书名" />
        </el-form-item>
        <el-form-item label="作者" prop="author">
          <el-input v-model="form.author" placeholder="请输入作者" />
        </el-form-item>
        <el-form-item label="类别" prop="category">
          <el-input v-model="form.category" placeholder="文学 / 科学 / 经管..." />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input
            v-model="form.remark"
            type="textarea"
            :rows="3"
            placeholder="可选的备注信息"
          />
        </el-form-item>
      </el-form>

      <div class="footer">
        <el-button @click="close" class="ghost">取消</el-button>
        <el-button type="primary" class="primary" @click="handleSubmit">保存</el-button>
      </div>
    </div>
  </el-dialog>
</template>

<style scoped>
.dialog-shell {
  padding: 4px 6px 2px;
}

.dialog-head h3 {
  margin: 2px 0 4px;
  font-size: 18px;
  font-weight: 700;
  color: #0b1220;
}

.dialog-head .hint {
  margin: 0;
  color: #5f6472;
  font-size: 13px;
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 11px;
  color: #7c7f88;
  margin: 0;
}

.apple-form :deep(.el-form-item__label) {
  color: #3c4049;
  font-weight: 600;
  padding-right: 12px;
  position: relative;
}

.apple-form :deep(.el-form-item.is-required > .el-form-item__label:before) {
  color: #e8615a;
  font-weight: 700;
  margin-right: 4px;
}

.apple-form :deep(.el-input__wrapper),
.apple-form :deep(.el-textarea__inner) {
  border-radius: 14px;
  background: #f5f6f7;
  box-shadow: inset 0 0 0 1px #e5e7eb;
  transition: all 0.25s ease;
}

.apple-form :deep(.el-input__wrapper.is-focus) {
  box-shadow: inset 0 0 0 1.5px #1d9bf0, 0 6px 20px rgba(0, 0, 0, 0.06);
  background: #ffffff;
}

.apple-form :deep(.el-textarea__inner:focus) {
  box-shadow: inset 0 0 0 1.5px #1d9bf0, 0 6px 20px rgba(0, 0, 0, 0.06);
  background: #ffffff;
}

.apple-form :deep(.el-form-item) {
  margin-bottom: 18px;
}

.footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 6px;
}

.ghost {
  --el-button-bg-color: #f6f7f8;
  --el-button-text-color: #1f2937;
  --el-button-border-color: #e5e7eb;
  border-radius: 12px;
}

.primary {
  --el-button-bg-color: #111827;
  --el-button-border-color: #111827;
  --el-button-hover-bg-color: #0b1624;
  --el-button-text-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.16);
}

:deep(.apple-dialog) {
  --el-overlay-color: rgba(15, 23, 42, 0.5);
}

:deep(.apple-dialog .el-dialog) {
  border-radius: 22px;
  padding: 12px 12px 16px;
  background: linear-gradient(145deg, #ffffff, #f5f6f8);
  box-shadow:
    0 20px 55px rgba(15, 23, 42, 0.25),
    0 1px 0 rgba(255, 255, 255, 0.8) inset;
}

:deep(.apple-dialog .el-dialog__header) {
  margin: 0 0 8px;
  padding: 0;
  border-bottom: none;
}

:deep(.apple-dialog .el-dialog__title) {
  display: none;
}

:deep(.apple-dialog .el-dialog__body) {
  padding: 4px 2px 0;
}

:deep(.apple-dialog .el-dialog__footer) {
  display: none;
}
</style>
