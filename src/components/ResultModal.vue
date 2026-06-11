<script setup lang="ts">
import { ref, watch } from 'vue'
import { Trophy, XCircle, RotateCcw, ChevronRight } from 'lucide-vue-next'

interface Props {
  show: boolean
  isWin: boolean
  message?: string
  hasNext?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  message: '',
  hasNext: false,
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'reset'): void
  (e: 'next'): void
}>()

const isVisible = ref(false)
const particles = ref<Array<{ id: number; x: number; y: number; color: string; delay: number }>>([])

watch(() => props.show, (newVal) => {
  if (newVal) {
    isVisible.value = true
    generateParticles()
  } else {
    setTimeout(() => {
      isVisible.value = false
    }, 300)
  }
})

function generateParticles() {
  particles.value = []
  const colors = props.isWin
    ? ['#fbbf24', '#f59e0b', '#22c55e', '#4ade80', '#60a5fa']
    : ['#ef4444', '#f87171', '#f97316', '#fb923c']

  for (let i = 0; i < 30; i++) {
    particles.value.push({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 0.5,
    })
  }
}

function handleClose() {
  emit('close')
}

function handleReset() {
  emit('reset')
  emit('close')
}

function handleNext() {
  emit('next')
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="show" class="modal-overlay" @click.self="handleClose">
        <div class="particles-container" v-if="isVisible">
          <div
            v-for="particle in particles"
            :key="particle.id"
            class="particle"
            :style="{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              backgroundColor: particle.color,
              animationDelay: `${particle.delay}s`,
            }"
          />
        </div>

        <div class="modal-content" :class="{ win: isWin, lose: !isWin }">
          <div class="result-icon">
            <Trophy v-if="isWin" class="icon-win" :size="80" />
            <XCircle v-else class="icon-lose" :size="80" />
          </div>

          <h2 class="result-title">
            {{ isWin ? '🎉 恭喜通关！' : '😔 挑战失败' }}
          </h2>

          <p class="result-message">
            {{ message || (isWin ? '你成功完成了这道题目！' : '再试一次，你可以的！') }}
          </p>

          <div class="result-actions">
            <button class="action-btn btn-secondary" @click="handleReset">
              <RotateCcw :size="18" />
              <span>重新挑战</span>
            </button>

            <button
              v-if="isWin && hasNext"
              class="action-btn btn-primary"
              @click="handleNext"
            >
              <span>下一题</span>
              <ChevronRight :size="18" />
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  overflow: hidden;
}

.particles-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
}

.particle {
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  animation: particle-float 2s ease-out forwards;
}

@keyframes particle-float {
  0% {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
  100% {
    transform: translateY(-200px) scale(0);
    opacity: 0;
  }
}

.modal-content {
  position: relative;
  background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
  border-radius: 24px;
  padding: 48px;
  text-align: center;
  max-width: 400px;
  width: 90%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  border: 2px solid transparent;
}

.modal-content.win {
  border-color: rgba(251, 191, 36, 0.5);
  box-shadow:
    0 20px 60px rgba(0, 0, 0, 0.5),
    0 0 60px rgba(251, 191, 36, 0.2);
}

.modal-content.lose {
  border-color: rgba(239, 68, 68, 0.5);
  box-shadow:
    0 20px 60px rgba(0, 0, 0, 0.5),
    0 0 60px rgba(239, 68, 68, 0.2);
}

.result-icon {
  margin-bottom: 24px;
  animation: icon-bounce 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes icon-bounce {
  0% {
    transform: scale(0);
  }
  60% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1);
  }
}

.icon-win {
  color: #fbbf24;
  filter: drop-shadow(0 0 20px rgba(251, 191, 36, 0.5));
}

.icon-lose {
  color: #ef4444;
  filter: drop-shadow(0 0 20px rgba(239, 68, 68, 0.5));
}

.result-title {
  font-size: 32px;
  font-weight: 700;
  margin: 0 0 16px 0;
  color: #f9fafb;
}

.result-message {
  font-size: 16px;
  color: #9ca3af;
  margin: 0 0 32px 0;
  line-height: 1.6;
}

.result-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-primary {
  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(34, 197, 94, 0.4);
}

.btn-secondary {
  background: linear-gradient(135deg, #4b5563 0%, #374151 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.btn-secondary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-content,
.modal-leave-to .modal-content {
  transform: scale(0.9) translateY(20px);
}
</style>
