import { EMPTY, BLACK, WHITE, DIRECTIONS } from './constants'

export type Stone = typeof EMPTY | typeof BLACK | typeof WHITE
export type Board = Stone[][]
export type Position = [number, number]
export type Group = Position[]

export function createEmptyBoard(size: number): Board {
  return Array.from({ length: size }, () => Array(size).fill(EMPTY))
}

export function cloneBoard(board: Board): Board {
  return board.map(row => [...row])
}

export function isValidPosition(x: number, y: number, size: number): boolean {
  return x >= 0 && x < size && y >= 0 && y < size
}

export function getGroup(board: Board, x: number, y: number): { group: Group; liberties: Set<string> } {
  const size = board.length
  const color = board[x][y]
  if (color === EMPTY) return { group: [], liberties: new Set() }

  const visited = new Set<string>()
  const group: Group = []
  const liberties = new Set<string>()
  const queue: Position[] = [[x, y]]

  while (queue.length > 0) {
    const [cx, cy] = queue.shift()!
    const key = `${cx},${cy}`
    if (visited.has(key)) continue
    visited.add(key)
    group.push([cx, cy])

    for (const [dx, dy] of DIRECTIONS) {
      const nx = cx + dx
      const ny = cy + dy
      if (!isValidPosition(nx, ny, size)) continue

      const neighborKey = `${nx},${ny}`
      const neighbor = board[nx][ny]

      if (neighbor === EMPTY) {
        liberties.add(neighborKey)
      } else if (neighbor === color && !visited.has(neighborKey)) {
        queue.push([nx, ny])
      }
    }
  }

  return { group, liberties }
}

export function calculateLiberties(board: Board, x: number, y: number): number {
  const { liberties } = getGroup(board, x, y)
  return liberties.size
}

export function removeGroup(board: Board, group: Group): Board {
  const newBoard = cloneBoard(board)
  for (const [x, y] of group) {
    newBoard[x][y] = EMPTY
  }
  return newBoard
}

export function getOpponent(color: Stone): Stone {
  return color === BLACK ? WHITE : BLACK
}

export function findCapturedStones(board: Board, x: number, y: number, color: Stone): Group[] {
  const size = board.length
  const opponent = getOpponent(color)
  const capturedGroups: Group[] = []
  const checked = new Set<string>()

  for (const [dx, dy] of DIRECTIONS) {
    const nx = x + dx
    const ny = y + dy
    const key = `${nx},${ny}`
    if (!isValidPosition(nx, ny, size)) continue
    if (board[nx][ny] !== opponent) continue
    if (checked.has(key)) continue

    const { group, liberties } = getGroup(board, nx, ny)
    group.forEach(([gx, gy]) => checked.add(`${gx},${gy}`))

    if (liberties.size === 0) {
      capturedGroups.push(group)
    }
  }

  return capturedGroups
}

export function isSuicide(board: Board, x: number, y: number, color: Stone): boolean {
  const testBoard = cloneBoard(board)
  testBoard[x][y] = color

  const captured = findCapturedStones(testBoard, x, y, color)
  if (captured.length > 0) return false

  const { liberties } = getGroup(testBoard, x, y)
  return liberties.size === 0
}

export function isKo(board: Board, x: number, y: number, color: Stone, previousBoard: Board | null): boolean {
  if (!previousBoard) return false

  const testBoard = cloneBoard(board)
  testBoard[x][y] = color

  const captured = findCapturedStones(testBoard, x, y, color)
  for (const group of captured) {
    testBoard[x][y] = color
    for (const [gx, gy] of group) {
      testBoard[gx][gy] = EMPTY
    }
  }

  return boardsEqual(testBoard, previousBoard)
}

export function boardsEqual(board1: Board, board2: Board): boolean {
  if (board1.length !== board2.length) return false
  const size = board1.length
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      if (board1[i][j] !== board2[i][j]) return false
    }
  }
  return true
}

export function isValidMove(
  board: Board,
  x: number,
  y: number,
  color: Stone,
  previousBoard: Board | null = null
): boolean {
  const size = board.length
  if (!isValidPosition(x, y, size)) return false
  if (board[x][y] !== EMPTY) return false
  if (isSuicide(board, x, y, color)) return false
  if (isKo(board, x, y, color, previousBoard)) return false
  return true
}

export function placeStone(
  board: Board,
  x: number,
  y: number,
  color: Stone
): { newBoard: Board; captured: Group[] } {
  const newBoard = cloneBoard(board)
  newBoard[x][y] = color

  const captured = findCapturedStones(newBoard, x, y, color)
  for (const group of captured) {
    for (const [gx, gy] of group) {
      newBoard[gx][gy] = EMPTY
    }
  }

  return { newBoard, captured }
}

function getEmptyGroup(board: Board, x: number, y: number): Group {
  const size = board.length
  if (board[x][y] !== EMPTY) return []

  const visited = new Set<string>()
  const group: Group = []
  const queue: Position[] = [[x, y]]

  while (queue.length > 0) {
    const [cx, cy] = queue.shift()!
    const key = `${cx},${cy}`
    if (visited.has(key)) continue
    visited.add(key)
    group.push([cx, cy])

    for (const [dx, dy] of DIRECTIONS) {
      const nx = cx + dx
      const ny = cy + dy
      if (!isValidPosition(nx, ny, size)) continue
      if (board[nx][ny] !== EMPTY) continue
      const neighborKey = `${nx},${ny}`
      if (!visited.has(neighborKey)) {
        queue.push([nx, ny])
      }
    }
  }

  return group
}

export function findEyes(board: Board, group: Group): Position[] {
  const size = board.length
  const eyes: Position[] = []
  const groupSet = new Set(group.map(([x, y]) => `${x},${y}`))
  const checked = new Set<string>()

  for (const [gx, gy] of group) {
    for (const [dx, dy] of DIRECTIONS) {
      const nx = gx + dx
      const ny = gy + dy
      const key = `${nx},${ny}`
      if (!isValidPosition(nx, ny, size)) continue
      if (board[nx][ny] !== EMPTY) continue
      if (checked.has(key)) continue

      const emptyGroup = getEmptyGroup(board, nx, ny)
      emptyGroup.forEach(([ex, ey]) => checked.add(`${ex},${ey}`))

      const isSurrounded = emptyGroup.every(([ex, ey]) => {
        for (const [edx, edy] of DIRECTIONS) {
          const nnx = ex + edx
          const nny = ey + edy
          if (!isValidPosition(nnx, nny, size)) continue
          if (board[nnx][nny] === EMPTY) continue
          if (!groupSet.has(`${nnx},${nny}`)) return false
        }
        return true
      })

      if (isSurrounded && emptyGroup.length === 1) {
        eyes.push(emptyGroup[0])
      }
    }
  }

  return eyes
}

export function isRealEye(board: Board, eye: Position, group: Group): boolean {
  const size = board.length
  const [ex, ey] = eye
  const groupColor = board[group[0][0]][group[0][1]]
  const opponent = getOpponent(groupColor)

  let opponentCorners = 0
  let totalCorners = 0
  const corners = [
    [ex - 1, ey - 1],
    [ex - 1, ey + 1],
    [ex + 1, ey - 1],
    [ex + 1, ey + 1],
  ]

  for (const [cx, cy] of corners) {
    if (!isValidPosition(cx, cy, size)) continue
    totalCorners++
    if (board[cx][cy] === opponent) {
      opponentCorners++
    }
  }

  if (totalCorners <= 2) {
    return opponentCorners === 0
  } else if (totalCorners === 3) {
    return opponentCorners <= 1
  } else {
    return opponentCorners <= 1
  }
}

export function isGroupAlive(board: Board, group: Group): boolean {
  if (group.length === 0) return false

  const eyes = findEyes(board, group)
  const realEyes = eyes.filter(eye => isRealEye(board, eye, group))

  if (realEyes.length >= 2) return true

  const groupColor = board[group[0][0]][group[0][1]]
  const { liberties } = getGroup(board, group[0][0], group[0][1])

  if (liberties.size >= 3 && eyes.length >= 1) {
    return true
  }

  return false
}

export function getTargetGroupStatus(board: Board, targetPositions: Position[]): {
  isAlive: boolean
  group: Group
  remainingStones: number
} {
  if (targetPositions.length === 0) {
    return { isAlive: false, group: [], remainingStones: 0 }
  }

  const [tx, ty] = targetPositions[0]
  if (!isValidPosition(tx, ty, board.length) || board[tx][ty] === EMPTY) {
    return { isAlive: false, group: [], remainingStones: 0 }
  }

  const { group } = getGroup(board, tx, ty)
  const alive = isGroupAlive(board, group)

  return {
    isAlive: alive,
    group,
    remainingStones: group.length,
  }
}

export function checkWinCondition(
  board: Board,
  goalType: 'kill' | 'live',
  targetGroup: Position[]
): boolean {
  const status = getTargetGroupStatus(board, targetGroup)

  if (goalType === 'kill') {
    return !status.isAlive || status.remainingStones === 0
  } else {
    return status.isAlive
  }
}
