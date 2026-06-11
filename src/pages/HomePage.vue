<script setup lang="ts">
import { watch, computed } from 'vue'
import GoBoard from '../components/GoBoard.vue'
import ProblemInfo from '../components/ProblemInfo.vue'
import ControlPanel from '../components/ControlPanel.vue'
import ResultModal from '../components/ResultModal.vue'
import { useProblems } from '../composables/useProblems'
import { useGameLogic } from '../composables/useGameLogic'

const {
  currentProblem,
  currentProblemId,
  hasNextProblem,
  hasPrevProblem,
  nextProblem,
  prevProblem,
  goToProblem,
  markCompleted,
} = useProblems()

const {
  board,
  currentPlayer,
  currentPlayerLabel,
  moveHistory,
  isGameOver,
  isWin,
  capturedBlack,
  capturedWhite,
  showHint,
  makeMove,
  resetGame,
  undoMove,
  toggleHint,
  isTargetStone,
  isHintPosition,
  isLastMove,
  isInvalidMove,
} = useGameLogic(currentProblem)

const showModal = computed(() => isGameOver.value)
const canUndo = computed(() => moveHistory.value.length > 0 && !isGameOver.value)

function handlePlaceStone(x: number, y: number) {
  makeMove(x, y)
}

function handleReset() {
  resetGame()
}

function handleUndo() {
  undoMove()
}

function handlePrev() {
  prevProblem()
}

function handleNext() {
  nextProblem()
}

function handleHint() {
  toggleHint()
}

function handleModalClose() {
  if (!isWin.value) {
    resetGame()
  }
}

function handleModalReset() {
  resetGame()
}

function handleModalNext() {
  nextProblem()
}

watch(() => currentProblemId.value, () => {
  resetGame()
})

watch(() => isWin.value, (newVal) => {
  if (newVal && currentProblem.value) {
    markCompleted(currentProblemId.value)
  }
})
</script>

<template>
  <div class="game-container">
    <header class="game-header">
      <h1 class="game-title">
        <span class="title-icon">⚫</span>
        围棋死活题
        <span class="title-icon">⚪</span>
      </h1>
      <p class="game-subtitle">趣味围棋对战 · 提升棋力</p>
    </header>

    <main class="game-main">
      <div class="game-layout">
        <aside class="game-sidebar">
          <ProblemInfo
            :problem="currentProblem"
            :current-player="currentPlayerLabel"
            :captured-black="capturedBlack"
            :captured-white="capturedWhite"
            :move-count="moveHistory.length"
          />
        </aside>

        <section class="game-board-section">
          <GoBoard
            v-if="currentProblem && board.length > 0"
            :board="board"
            :size="currentProblem.boardSize"
            :current-player="currentPlayer"
            :disabled="isGameOver"
            :is-target-stone="isTargetStone"
            :is-hint-position="isHintPosition"
            :is-last-move="isLastMove"
            :is-invalid-move="isInvalidMove"
            @place-stone="handlePlaceStone"
          />

          <div v-else class="loading-board">
            <div class="loading-spinner" />
            <p>加载中...</p>
          </div>
        </section>
      </div>

      <div class="game-controls">
        <ControlPanel
          :disabled="isGameOver && !isWin"
          :can-undo="canUndo"
          :show-hint="showHint"
          :has-prev="hasPrevProblem"
          :has-next="hasNextProblem"
          @reset="handleReset"
          @undo="handleUndo"
          @prev="handlePrev"
          @next="handleNext"
          @hint="handleHint"
        />
      </div>

      <div class="problem-selector">
        <h3 class="selector-title">题目列表</h3>
        <div class="selector-grid">
          <button
            v-for="problem in 6"
            :key="problem"
            class="selector-btn"
            :class="{
              active: currentProblemId === problem,
            }"
            @click="() => goToProblem(problem)"
          >
            <span class="selector-number">{{ problem }}</span>
          </button>
        </div>
      </div>
    </main>

    <footer class="game-footer">
      <p>💡 提示：目标棋子会有金色边框闪烁，落子时请观察</p>
    </footer>

    <ResultModal
      :show="showModal"
      :is-win="isWin"
      :has-next="hasNextProblem"
      @close="handleModalClose"
      @reset="handleModalReset"
      @next="handleModalNext"
    />
  </div>
</template>

<style scoped>
.game-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
  padding: 20px;
  position: relative;
  overflow-x: hidden;
}

.game-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image:
    radial-gradient(circle at 20% 80%, rgba(251, 191, 36, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(34, 197, 94, 0.1) 0%, transparent 50%);
  pointer-events: none;
}

.game-header {
  text-align: center;
  margin-bottom: 30px;
  position: relative;
  z-index: 1;
}

.game-title {
  font-size: 42px;
  font-weight: 800;
  margin: 0 0 8px 0;
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.title-icon {
  font-size: 32px;
  -webkit-text-fill-color: initial;
}

.game-subtitle {
  font-size: 16px;
  color: #94a3b8;
  margin: 0;
  letter-spacing: 2px;
}

.game-main {
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.game-layout {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 24px;
  margin-bottom: 24px;
}

.game-sidebar {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.game-board-section {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  min-height: 400px;
}

.loading-board {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  gap: 16px;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(251, 191, 36, 0.2);
  border-top-color: #fbbf24;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.game-controls {
  margin-bottom: 24px;
}

.problem-selector {
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.selector-title {
  font-size: 18px;
  font-weight: 600;
  color: #f1f5f9;
  margin: 0 0 16px 0;
  text-align: center;
}

.selector-grid {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.selector-btn {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  border: 2px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
  color: #94a3b8;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.selector-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(251, 191, 36, 0.3);
  color: #fbbf24;
  transform: translateY(-2px);
}

.selector-btn.active {
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  border-color: #fbbf24;
  color: #1e293b;
  box-shadow: 0 4px 12px rgba(251, 191, 36, 0.3);
}

.selector-number {
  font-family: 'Segoe UI', sans-serif;
}

.game-footer {
  text-align: center;
  margin-top: 30px;
  color: #64748b;
  font-size: 14px;
  position: relative;
  z-index: 1;
}

@media (max-width: 1024px) {
  .game-layout {
    grid-template-columns: 1fr;
  }

  .game-sidebar {
    order: 2;
  }

  .game-board-section {
    order: 1;
  }
}

@media (max-width: 640px) {
  .game-title {
    font-size: 28px;
    gap: 8px;
  }

  .title-icon {
    font-size: 24px;
  }

  .game-subtitle {
    font-size: 14px;
  }

  .game-container {
    padding: 12px;
  }

  .game-board-section {
    padding: 12px;
  }
}
</style>
