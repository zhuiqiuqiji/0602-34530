import { ref, computed, watch, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import {
  cloneBoard,
  isValidMove,
  placeStone,
  checkWinCondition,
  getTargetGroupStatus,
  getOpponent,
} from '../utils/goRules'
import type { Board, Position, Group, Stone } from '../utils/goRules'
import { EMPTY, BLACK, WHITE } from '../utils/constants'
import type { Problem } from '../data/problems'

interface MoveRecord {
  x: number
  y: number
  color: Stone
  captured: Group[]
  boardBefore: Board
  boardAfter: Board
}

export function useGameLogic(problemRef: MaybeRefOrGetter<Problem | undefined>) {
  const board = ref<Board>([])
  const currentPlayer = ref<Stone>(BLACK)
  const moveHistory = ref<MoveRecord[]>([])
  const previousBoard = ref<Board | null>(null)
  const isGameOver = ref(false)
  const isWin = ref(false)
  const capturedBlack = ref(0)
  const capturedWhite = ref(0)
  const showHint = ref(false)
  const lastMove = ref<Position | null>(null)
  const invalidMove = ref<Position | null>(null)

  function getProblem(): Problem | undefined {
    return toValue(problemRef)
  }

  const currentPlayerLabel = computed(() => {
    return currentPlayer.value === BLACK ? 'black' : 'white'
  })

  const targetStatus = computed(() => {
    const problem = getProblem()
    if (!problem || board.value.length === 0) return null
    return getTargetGroupStatus(board.value, problem.targetGroup)
  })

  function initGame() {
    const problem = getProblem()
    if (!problem) return

    board.value = cloneBoard(problem.initialBoard)
    currentPlayer.value = problem.firstPlayer === 'black' ? BLACK : WHITE
    moveHistory.value = []
    previousBoard.value = null
    isGameOver.value = false
    isWin.value = false
    capturedBlack.value = 0
    capturedWhite.value = 0
    showHint.value = false
    lastMove.value = null
    invalidMove.value = null
  }

  watch(() => toValue(problemRef), () => {
    initGame()
  }, { immediate: true })

  function resetGame() {
    initGame()
  }

  function makeMove(x: number, y: number): boolean {
    const problem = getProblem()
    if (!problem || isGameOver.value) return false
    if (board.value.length === 0) return false

    const color = currentPlayer.value

    if (!isValidMove(board.value, x, y, color, previousBoard.value)) {
      invalidMove.value = [x, y]
      setTimeout(() => {
        invalidMove.value = null
      }, 500)
      return false
    }

    const boardBefore = cloneBoard(board.value)
    const { newBoard, captured } = placeStone(board.value, x, y, color)

    let capturedCount = 0
    for (const group of captured) {
      capturedCount += group.length
    }

    if (color === BLACK) {
      capturedWhite.value += capturedCount
    } else {
      capturedBlack.value += capturedCount
    }

    previousBoard.value = boardBefore
    board.value = newBoard
    lastMove.value = [x, y]

    moveHistory.value.push({
      x,
      y,
      color,
      captured,
      boardBefore,
      boardAfter: cloneBoard(newBoard),
    })

    if (checkWinCondition(newBoard, problem.goalType, problem.targetGroup)) {
      isGameOver.value = true
      isWin.value = true
      return true
    }

    if (problem.goalType === 'kill') {
      const status = getTargetGroupStatus(newBoard, problem.targetGroup)
      if (status.remainingStones === 0 || !status.isAlive) {
        isGameOver.value = true
        isWin.value = true
        return true
      }
    } else {
      const status = getTargetGroupStatus(newBoard, problem.targetGroup)
      if (status.isAlive) {
        isGameOver.value = true
        isWin.value = true
        return true
      }
    }

    currentPlayer.value = getOpponent(color) as Stone

    return true
  }

  function undoMove() {
    if (moveHistory.value.length === 0) return

    const lastMoveRecord = moveHistory.value.pop()!
    board.value = lastMoveRecord.boardBefore
    currentPlayer.value = lastMoveRecord.color
    previousBoard.value = moveHistory.value.length > 0
      ? moveHistory.value[moveHistory.value.length - 1].boardBefore
      : null

    let capturedCount = 0
    for (const group of lastMoveRecord.captured) {
      capturedCount += group.length
    }

    if (lastMoveRecord.color === BLACK) {
      capturedWhite.value -= capturedCount
    } else {
      capturedBlack.value -= capturedCount
    }

    lastMove.value = moveHistory.value.length > 0
      ? [moveHistory.value[moveHistory.value.length - 1].x, moveHistory.value[moveHistory.value.length - 1].y]
      : null

    isGameOver.value = false
    isWin.value = false
  }

  function toggleHint() {
    showHint.value = !showHint.value
  }

  function isTargetStone(x: number, y: number): boolean {
    const problem = getProblem()
    if (!problem) return false
    return problem.targetGroup.some(([tx, ty]) => tx === x && ty === y)
  }

  function isHintPosition(x: number, y: number): boolean {
    const problem = getProblem()
    if (!problem || !showHint.value) return false
    const moveIndex = moveHistory.value.length
    if (moveIndex >= problem.solution.length) return false
    const [hx, hy] = problem.solution[moveIndex]
    if (board.value.length > 0 && board.value[hx][hy] !== EMPTY) return false
    return hx === x && hy === y
  }

  function isLastMove(x: number, y: number): boolean {
    if (!lastMove.value) return false
    return lastMove.value[0] === x && lastMove.value[1] === y
  }

  function isInvalidMove(x: number, y: number): boolean {
    if (!invalidMove.value) return false
    return invalidMove.value[0] === x && invalidMove.value[1] === y
  }

  return {
    board,
    currentPlayer,
    currentPlayerLabel,
    moveHistory,
    isGameOver,
    isWin,
    capturedBlack,
    capturedWhite,
    showHint,
    lastMove,
    targetStatus,
    makeMove,
    resetGame,
    undoMove,
    toggleHint,
    isTargetStone,
    isHintPosition,
    isLastMove,
    isInvalidMove,
    initGame,
  }
}
