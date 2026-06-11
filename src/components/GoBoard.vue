<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Board, Position } from '../utils/goRules'
import { EMPTY, BLACK, WHITE } from '../utils/constants'

interface Props {
  board: Board
  size: number
  currentPlayer: number
  disabled?: boolean
  isTargetStone: (x: number, y: number) => boolean
  isHintPosition: (x: number, y: number) => boolean
  isLastMove: (x: number, y: number) => boolean
  isInvalidMove: (x: number, y: number) => boolean
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
})

const emit = defineEmits<{
  (e: 'place-stone', x: number, y: number): void
}>()

const hoverPosition = ref<Position | null>(null)

const cellSize = computed(() => {
  return props.size <= 9 ? 40 : props.size <= 13 ? 32 : 28
})

const boardPixelSize = computed(() => {
  return cellSize.value * (props.size - 1) + 40
})

function getStarPoints(size: number): Position[] {
  if (size === 9) {
    return [[2, 2], [2, 6], [4, 4], [6, 2], [6, 6]]
  } else if (size === 13) {
    return [[3, 3], [3, 9], [6, 6], [9, 3], [9, 9]]
  } else if (size === 19) {
    return [[3, 3], [3, 9], [3, 15], [9, 3], [9, 9], [9, 15], [15, 3], [15, 9], [15, 15]]
  }
  return []
}

const starPoints = computed(() => getStarPoints(props.size))

function handleClick(x: number, y: number) {
  if (props.disabled) return
  if (props.board[x][y] !== EMPTY) return
  emit('place-stone', x, y)
}

function handleMouseEnter(x: number, y: number) {
  if (props.disabled) return
  if (props.board[x][y] !== EMPTY) return
  hoverPosition.value = [x, y]
}

function handleMouseLeave() {
  hoverPosition.value = null
}

function isHovered(x: number, y: number): boolean {
  return hoverPosition.value?.[0] === x && hoverPosition.value?.[1] === y
}

function getStoneClass(stone: number, x: number, y: number): string {
  const classes: string[] = ['stone']
  if (stone === BLACK) classes.push('stone-black')
  if (stone === WHITE) classes.push('stone-white')
  if (props.isTargetStone(x, y)) classes.push('stone-target')
  if (props.isLastMove(x, y)) classes.push('stone-last-move')
  if (props.isInvalidMove(x, y)) classes.push('stone-invalid')
  return classes.join(' ')
}

function getIntersectionClass(x: number, y: number): string {
  const classes: string[] = ['intersection']
  if (props.isHintPosition(x, y)) classes.push('hint-position')
  return classes.join(' ')
}
</script>

<template>
  <div class="go-board-container">
    <div
      class="go-board"
      :style="{
        width: `${boardPixelSize}px`,
        height: `${boardPixelSize}px`,
        '--cell-size': `${cellSize}px`,
      }"
    >
      <div class="board-grid">
        <div
          v-for="(_, i) in size"
          :key="`h-${i}`"
          class="grid-line horizontal"
          :style="{
            top: `${20 + i * cellSize}px`,
            left: '20px',
            width: `${(size - 1) * cellSize}px`,
          }"
        />
        <div
          v-for="(_, i) in size"
          :key="`v-${i}`"
          class="grid-line vertical"
          :style="{
            left: `${20 + i * cellSize}px`,
            top: '20px',
            height: `${(size - 1) * cellSize}px`,
          }"
        />
        <div
          v-for="(point, idx) in starPoints"
          :key="`star-${idx}`"
          class="star-point"
          :style="{
            left: `${20 + point[1] * cellSize - 4}px`,
            top: `${20 + point[0] * cellSize - 4}px`,
          }"
        />
      </div>

      <div class="board-intersections">
        <div
          v-for="(_, x) in size"
          :key="`row-${x}`"
          class="board-row"
        >
          <div
            v-for="(_, y) in size"
            :key="`cell-${x}-${y}`"
            :class="getIntersectionClass(x, y)"
            :style="{
              left: `${20 + y * cellSize}px`,
              top: `${20 + x * cellSize}px`,
              width: `${cellSize}px`,
              height: `${cellSize}px`,
            }"
            @click="handleClick(x, y)"
            @mouseenter="handleMouseEnter(x, y)"
            @mouseleave="handleMouseLeave"
          >
            <div
              v-if="board[x][y] !== EMPTY"
              :class="getStoneClass(board[x][y], x, y)"
              :style="{
                width: `${cellSize - 4}px`,
                height: `${cellSize - 4}px`,
              }"
            >
              <div v-if="isLastMove(x, y)" class="last-move-marker" />
            </div>

            <div
              v-else-if="isHovered(x, y) && !disabled"
              class="stone stone-preview"
              :class="currentPlayer === BLACK ? 'stone-black' : 'stone-white'"
              :style="{
                width: `${cellSize - 4}px`,
                height: `${cellSize - 4}px`,
              }"
            />

            <div
              v-if="isHintPosition(x, y)"
              class="hint-marker"
            />
          </div>
        </div>
      </div>

      <div class="coordinates coordinates-top">
        <span
          v-for="(_, i) in size"
          :key="`coord-top-${i}`"
          class="coord-label"
          :style="{ left: `${20 + i * cellSize}px` }"
        >
          {{ String.fromCharCode(65 + i) }}
        </span>
      </div>
      <div class="coordinates coordinates-bottom">
        <span
          v-for="(_, i) in size"
          :key="`coord-bottom-${i}`"
          class="coord-label"
          :style="{ left: `${20 + i * cellSize}px` }"
        >
          {{ String.fromCharCode(65 + i) }}
        </span>
      </div>
      <div class="coordinates coordinates-left">
        <span
          v-for="(_, i) in size"
          :key="`coord-left-${i}`"
          class="coord-label"
          :style="{ top: `${20 + i * cellSize}px` }"
        >
          {{ size - i }}
        </span>
      </div>
      <div class="coordinates coordinates-right">
        <span
          v-for="(_, i) in size"
          :key="`coord-right-${i}`"
          class="coord-label"
          :style="{ top: `${20 + i * cellSize}px` }"
        >
          {{ size - i }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.go-board-container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.go-board {
  position: relative;
  background: linear-gradient(135deg, #deb887 0%, #d2a679 50%, #c4956a 100%);
  border-radius: 8px;
  box-shadow:
    0 10px 30px rgba(0, 0, 0, 0.3),
    inset 0 2px 10px rgba(255, 255, 255, 0.2),
    inset 0 -2px 10px rgba(0, 0, 0, 0.1);
  background-image:
    linear-gradient(135deg, #deb887 0%, #d2a679 50%, #c4956a 100%),
    repeating-linear-gradient(
      45deg,
      transparent,
      transparent 2px,
      rgba(0, 0, 0, 0.03) 2px,
      rgba(0, 0, 0, 0.03) 4px
    );
}

.board-grid {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.grid-line {
  position: absolute;
  background-color: #5c4033;
}

.grid-line.horizontal {
  height: 1px;
}

.grid-line.vertical {
  width: 1px;
}

.star-point {
  position: absolute;
  width: 8px;
  height: 8px;
  background-color: #5c4033;
  border-radius: 50%;
}

.board-intersections {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.intersection {
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  transition: background-color 0.15s ease;
}

.intersection:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.intersection.hint-position {
  animation: hint-pulse 1.5s ease-in-out infinite;
}

@keyframes hint-pulse {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.4);
  }
  50% {
    box-shadow: 0 0 0 10px rgba(34, 197, 94, 0);
  }
}

.stone {
  position: relative;
  border-radius: 50%;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  animation: stone-place 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes stone-place {
  0% {
    transform: scale(0) translateY(-20px);
    opacity: 0;
  }
  60% {
    transform: scale(1.1) translateY(0);
  }
  100% {
    transform: scale(1) translateY(0);
    opacity: 1;
  }
}

.stone-black {
  background: radial-gradient(circle at 30% 30%, #4a4a4a, #1a1a1a 60%, #000000);
  box-shadow:
    2px 2px 4px rgba(0, 0, 0, 0.5),
    inset -2px -2px 4px rgba(0, 0, 0, 0.3),
    inset 2px 2px 4px rgba(255, 255, 255, 0.1);
}

.stone-white {
  background: radial-gradient(circle at 30% 30%, #ffffff, #e8e8e8 60%, #d0d0d0);
  box-shadow:
    2px 2px 4px rgba(0, 0, 0, 0.3),
    inset -2px -2px 4px rgba(0, 0, 0, 0.1),
    inset 2px 2px 4px rgba(255, 255, 255, 0.8);
}

.stone-preview {
  opacity: 0.5;
  animation: none;
}

.stone-target {
  animation: target-pulse 2s ease-in-out infinite;
}

@keyframes target-pulse {
  0%, 100% {
    box-shadow:
      0 0 0 2px rgba(212, 175, 55, 0.8),
      0 0 10px rgba(212, 175, 55, 0.5);
  }
  50% {
    box-shadow:
      0 0 0 4px rgba(212, 175, 55, 0.4),
      0 0 20px rgba(212, 175, 55, 0.3);
  }
}

.stone-last-move {
  animation: none;
}

.last-move-marker {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 8px;
  height: 8px;
  background-color: #ef4444;
  border-radius: 50%;
}

.stone-invalid {
  animation: shake 0.5s ease-in-out;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-5px); }
  40%, 80% { transform: translateX(5px); }
}

.hint-marker {
  position: absolute;
  width: 16px;
  height: 16px;
  border: 3px solid #22c55e;
  border-radius: 50%;
  animation: hint-marker-pulse 1s ease-in-out infinite;
}

@keyframes hint-marker-pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.7;
  }
}

.coordinates {
  position: absolute;
  color: #5c4033;
  font-size: 12px;
  font-weight: 600;
  pointer-events: none;
}

.coord-label {
  position: absolute;
  transform: translate(-50%, -50%);
  font-family: 'Segoe UI', sans-serif;
}

.coordinates-top {
  top: 5px;
  left: 0;
  width: 100%;
  height: 20px;
}

.coordinates-bottom {
  bottom: 5px;
  left: 0;
  width: 100%;
  height: 20px;
}

.coordinates-left {
  left: 5px;
  top: 0;
  width: 20px;
  height: 100%;
}

.coordinates-right {
  right: 5px;
  top: 0;
  width: 20px;
  height: 100%;
}

.coordinates-left .coord-label,
.coordinates-right .coord-label {
  transform: translate(-50%, -50%);
}
</style>
