export const EMPTY = 0
export const BLACK = 1
export const WHITE = 2

export const DIRECTIONS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
] as const

export const DIFFICULTY_MAP = {
  easy: { label: '初级', color: '#22c55e' },
  medium: { label: '中级', color: '#f59e0b' },
  hard: { label: '高级', color: '#ef4444' },
} as const

export const GOAL_TYPE_MAP = {
  kill: { label: '杀棋', description: '杀死目标棋子' },
  live: { label: '做活', description: '让目标棋子活棋' },
} as const

export const PLAYER_MAP = {
  black: { label: '黑方', color: '#1a1a1a' },
  white: { label: '白方', color: '#f5f5f5' },
} as const
