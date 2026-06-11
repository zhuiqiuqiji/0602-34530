<script setup lang="ts">
import { computed } from 'vue'
import { DIFFICULTY_MAP, GOAL_TYPE_MAP, PLAYER_MAP } from '../utils/constants'
import type { Problem } from '../data/problems'

interface Props {
  problem: Problem | undefined
  currentPlayer: string
  capturedBlack: number
  capturedWhite: number
  moveCount: number
}

const props = defineProps<Props>()

const difficultyInfo = computed(() => {
  if (!props.problem) return null
  return DIFFICULTY_MAP[props.problem.difficulty]
})

const goalInfo = computed(() => {
  if (!props.problem) return null
  return GOAL_TYPE_MAP[props.problem.goalType]
})

const firstPlayerInfo = computed(() => {
  if (!props.problem) return null
  return PLAYER_MAP[props.problem.firstPlayer]
})

const currentPlayerInfo = computed(() => {
  return PLAYER_MAP[props.currentPlayer as keyof typeof PLAYER_MAP]
})
</script>

<template>
  <div class="problem-info" v-if="problem">
    <div class="info-header">
      <h2 class="problem-title">{{ problem.name }}</h2>
      <div class="problem-meta">
        <span class="problem-id">#{{ problem.id }}</span>
        <span
          class="difficulty-badge"
          :style="{ backgroundColor: difficultyInfo?.color }"
        >
          {{ difficultyInfo?.label }}
        </span>
      </div>
    </div>

    <div class="info-cards">
      <div class="info-card">
        <div class="card-label">目标</div>
        <div class="card-value goal-value" :class="problem.goalType">
          <span class="goal-icon">{{ problem.goalType === 'kill' ? '⚔️' : '🛡️' }}</span>
          {{ goalInfo?.label }}
        </div>
      </div>

      <div class="info-card">
        <div class="card-label">先手</div>
        <div class="card-value">
          <span
            class="player-indicator"
            :class="problem.firstPlayer"
          />
          {{ firstPlayerInfo?.label }}
        </div>
      </div>

      <div class="info-card">
        <div class="card-label">当前</div>
        <div class="card-value">
          <span
            class="player-indicator"
            :class="currentPlayer"
          />
          {{ currentPlayerInfo?.label }}
        </div>
      </div>
    </div>

    <div class="description-box">
      <div class="description-label">题目说明</div>
      <p class="description-text">{{ problem.description }}</p>
    </div>

    <div class="stats-row">
      <div class="stat-item">
        <span class="stat-label">步数</span>
        <span class="stat-value">{{ moveCount }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">提黑</span>
        <span class="stat-value capture-black">{{ capturedBlack }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">提白</span>
        <span class="stat-value capture-white">{{ capturedWhite }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.problem-info {
  background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
  border-radius: 16px;
  padding: 24px;
  color: #f9fafb;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.info-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}

.problem-title {
  font-size: 24px;
  font-weight: 700;
  margin: 0;
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.problem-meta {
  display: flex;
  gap: 12px;
  align-items: center;
}

.problem-id {
  font-size: 14px;
  color: #9ca3af;
  font-weight: 600;
}

.difficulty-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  color: white;
}

.info-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 20px;
}

.info-card {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 16px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.info-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.card-label {
  font-size: 12px;
  color: #9ca3af;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.card-value {
  font-size: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.goal-value.kill {
  color: #f87171;
}

.goal-value.live {
  color: #4ade80;
}

.goal-icon {
  font-size: 18px;
}

.player-indicator {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: inline-block;
}

.player-indicator.black {
  background: radial-gradient(circle at 30% 30%, #4a4a4a, #1a1a1a);
  box-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
}

.player-indicator.white {
  background: radial-gradient(circle at 30% 30%, #ffffff, #e0e0e0);
  box-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
}

.description-box {
  background: rgba(251, 191, 36, 0.1);
  border: 1px solid rgba(251, 191, 36, 0.2);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 20px;
}

.description-label {
  font-size: 12px;
  color: #fbbf24;
  font-weight: 600;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.description-text {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: #d1d5db;
}

.stats-row {
  display: flex;
  justify-content: space-around;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 12px;
  padding: 16px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.stat-label {
  font-size: 12px;
  color: #6b7280;
}

.stat-value {
  font-size: 20px;
  font-weight: 700;
  color: #f9fafb;
}

.stat-value.capture-black {
  color: #1f2937;
  text-shadow:
    -1px -1px 0 #fff,
    1px -1px 0 #fff,
    -1px 1px 0 #fff,
    1px 1px 0 #fff;
}

.stat-value.capture-white {
  color: #f3f4f6;
  text-shadow:
    -1px -1px 0 #000,
    1px -1px 0 #000,
    -1px 1px 0 #000,
    1px 1px 0 #000;
}
</style>
