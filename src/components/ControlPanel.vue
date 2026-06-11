<script setup lang="ts">
import { RotateCcw, ChevronLeft, ChevronRight, Lightbulb, Undo2 } from 'lucide-vue-next'

interface Props {
  disabled?: boolean
  canUndo?: boolean
  showHint?: boolean
  hasPrev?: boolean
  hasNext?: boolean
}

withDefaults(defineProps<Props>(), {
  disabled: false,
  canUndo: false,
  showHint: false,
  hasPrev: false,
  hasNext: false,
})

const emit = defineEmits<{
  (e: 'reset'): void
  (e: 'undo'): void
  (e: 'prev'): void
  (e: 'next'): void
  (e: 'hint'): void
}>()
</script>

<template>
  <div class="control-panel">
    <div class="control-row primary-controls">
      <button
        class="control-btn btn-secondary"
        :disabled="disabled || !hasPrev"
        @click="emit('prev')"
      >
        <ChevronLeft class="btn-icon" :size="20" />
        <span>上一题</span>
      </button>

      <button
        class="control-btn btn-primary"
        @click="emit('reset')"
      >
        <RotateCcw class="btn-icon" :size="20" />
        <span>重置</span>
      </button>

      <button
        class="control-btn btn-secondary"
        :disabled="disabled || !hasNext"
        @click="emit('next')"
      >
        <span>下一题</span>
        <ChevronRight class="btn-icon" :size="20" />
      </button>
    </div>

    <div class="control-row secondary-controls">
      <button
        class="control-btn btn-ghost"
        :disabled="disabled || !canUndo"
        @click="emit('undo')"
      >
        <Undo2 class="btn-icon" :size="18" />
        <span>悔棋</span>
      </button>

      <button
        class="control-btn btn-ghost hint-btn"
        :class="{ active: showHint }"
        :disabled="disabled"
        @click="emit('hint')"
      >
        <Lightbulb class="btn-icon" :size="18" />
        <span>{{ showHint ? '隐藏提示' : '显示提示' }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.control-panel {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
  background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.control-row {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.primary-controls {
  flex-wrap: wrap;
}

.secondary-controls {
  flex-wrap: wrap;
}

.control-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 120px;
}

.control-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
}

.btn-icon {
  flex-shrink: 0;
}

.btn-primary {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(245, 158, 11, 0.4);
}

.btn-primary:active:not(:disabled) {
  transform: translateY(0);
}

.btn-secondary {
  background: linear-gradient(135deg, #4b5563 0%, #374151 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.btn-secondary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

.btn-secondary:active:not(:disabled) {
  transform: translateY(0);
}

.btn-ghost {
  background: rgba(255, 255, 255, 0.05);
  color: #9ca3af;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.btn-ghost:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.1);
  color: #f9fafb;
  transform: translateY(-2px);
}

.btn-ghost:active:not(:disabled) {
  transform: translateY(0);
}

.hint-btn.active {
  background: rgba(34, 197, 94, 0.2);
  color: #4ade80;
  border-color: rgba(34, 197, 94, 0.3);
}

.hint-btn.active:hover:not(:disabled) {
  background: rgba(34, 197, 94, 0.3);
}
</style>
