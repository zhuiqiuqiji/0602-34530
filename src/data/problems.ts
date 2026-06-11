import type { Position, Board } from '../utils/goRules'
import { EMPTY, BLACK, WHITE } from '../utils/constants'

export interface Problem {
  id: number
  difficulty: 'easy' | 'medium' | 'hard'
  name: string
  boardSize: number
  firstPlayer: 'black' | 'white'
  goalType: 'kill' | 'live'
  targetGroup: Position[]
  initialBoard: Board
  solution: Position[]
  description: string
}

function create9x9Board(): Board {
  return Array.from({ length: 9 }, () => Array(9).fill(EMPTY))
}

const problem1Board = create9x9Board()
problem1Board[3][3] = WHITE
problem1Board[3][4] = WHITE
problem1Board[4][3] = WHITE
problem1Board[2][3] = BLACK
problem1Board[2][4] = BLACK
problem1Board[2][5] = BLACK
problem1Board[3][2] = BLACK
problem1Board[4][2] = BLACK
problem1Board[5][3] = BLACK
problem1Board[5][4] = BLACK
problem1Board[4][5] = BLACK

const problem2Board = create9x9Board()
problem2Board[4][4] = BLACK
problem2Board[4][5] = BLACK
problem2Board[5][4] = BLACK
problem2Board[3][4] = WHITE
problem2Board[3][5] = WHITE
problem2Board[3][6] = WHITE
problem2Board[4][3] = WHITE
problem2Board[5][3] = WHITE
problem2Board[6][4] = WHITE
problem2Board[6][5] = WHITE
problem2Board[5][6] = WHITE

const problem3Board = create9x9Board()
problem3Board[2][2] = BLACK
problem3Board[2][3] = BLACK
problem3Board[3][2] = BLACK
problem3Board[1][2] = WHITE
problem3Board[1][3] = WHITE
problem3Board[1][4] = WHITE
problem3Board[2][1] = WHITE
problem3Board[3][1] = WHITE
problem3Board[4][2] = WHITE
problem3Board[4][3] = WHITE
problem3Board[3][4] = WHITE

const problem4Board = create9x9Board()
problem4Board[4][4] = WHITE
problem4Board[4][5] = WHITE
problem4Board[5][4] = WHITE
problem4Board[5][5] = WHITE
problem4Board[3][3] = BLACK
problem4Board[3][4] = BLACK
problem4Board[3][5] = BLACK
problem4Board[3][6] = BLACK
problem4Board[4][3] = BLACK
problem4Board[4][6] = BLACK
problem4Board[5][3] = BLACK
problem4Board[5][6] = BLACK
problem4Board[6][3] = BLACK
problem4Board[6][4] = BLACK
problem4Board[6][5] = BLACK
problem4Board[6][6] = BLACK

const problem5Board = create9x9Board()
problem5Board[4][4] = BLACK
problem5Board[4][5] = BLACK
problem5Board[5][4] = BLACK
problem5Board[5][5] = BLACK
problem5Board[3][3] = WHITE
problem5Board[3][4] = WHITE
problem5Board[3][5] = WHITE
problem5Board[3][6] = WHITE
problem5Board[4][3] = WHITE
problem5Board[4][6] = WHITE
problem5Board[5][3] = WHITE
problem5Board[5][6] = WHITE
problem5Board[6][3] = WHITE
problem5Board[6][4] = WHITE
problem5Board[6][5] = WHITE
problem5Board[6][6] = WHITE
problem5Board[2][2] = BLACK
problem5Board[7][7] = BLACK

const problem6Board = create9x9Board()
problem6Board[3][4] = WHITE
problem6Board[4][3] = WHITE
problem6Board[4][4] = WHITE
problem6Board[4][5] = WHITE
problem6Board[5][4] = WHITE
problem6Board[2][3] = BLACK
problem6Board[2][4] = BLACK
problem6Board[2][5] = BLACK
problem6Board[3][2] = BLACK
problem6Board[3][6] = BLACK
problem6Board[4][2] = BLACK
problem6Board[4][6] = BLACK
problem6Board[5][2] = BLACK
problem6Board[5][6] = BLACK
problem6Board[6][3] = BLACK
problem6Board[6][4] = BLACK
problem6Board[6][5] = BLACK

export const problems: Problem[] = [
  {
    id: 1,
    difficulty: 'easy',
    name: '入门杀棋',
    boardSize: 9,
    firstPlayer: 'black',
    goalType: 'kill',
    targetGroup: [[3, 3], [3, 4], [4, 3]],
    initialBoard: problem1Board,
    solution: [[4, 4]],
    description: '黑先，杀死白棋。提示：找到白棋的气紧点。',
  },
  {
    id: 2,
    difficulty: 'easy',
    name: '入门做活',
    boardSize: 9,
    firstPlayer: 'white',
    goalType: 'live',
    targetGroup: [[4, 4], [4, 5], [5, 4]],
    initialBoard: problem2Board,
    solution: [[5, 5]],
    description: '白先，做活黑棋包围中的白棋。提示：做出两只眼。',
  },
  {
    id: 3,
    difficulty: 'easy',
    name: '角上杀棋',
    boardSize: 9,
    firstPlayer: 'white',
    goalType: 'kill',
    targetGroup: [[2, 2], [2, 3], [3, 2]],
    initialBoard: problem3Board,
    solution: [[3, 3]],
    description: '白先，杀死角上的黑棋。提示：利用角的特殊性。',
  },
  {
    id: 4,
    difficulty: 'medium',
    name: '大眼杀棋',
    boardSize: 9,
    firstPlayer: 'black',
    goalType: 'kill',
    targetGroup: [[4, 4], [4, 5], [5, 4], [5, 5]],
    initialBoard: problem4Board,
    solution: [[4, 4]],
    description: '黑先，杀死被包围的白棋。提示：点眼是关键。',
  },
  {
    id: 5,
    difficulty: 'medium',
    name: '双活做活',
    boardSize: 9,
    firstPlayer: 'black',
    goalType: 'live',
    targetGroup: [[4, 4], [4, 5], [5, 4], [5, 5]],
    initialBoard: problem5Board,
    solution: [[4, 4]],
    description: '黑先，做活被包围的黑棋。提示：确保做出两只真眼。',
  },
  {
    id: 6,
    difficulty: 'hard',
    name: '复杂杀棋',
    boardSize: 9,
    firstPlayer: 'black',
    goalType: 'kill',
    targetGroup: [[3, 4], [4, 3], [4, 4], [4, 5], [5, 4]],
    initialBoard: problem6Board,
    solution: [[4, 4]],
    description: '黑先，杀死白棋大龙。提示：需要精确计算次序。',
  },
]

export function getProblemById(id: number): Problem | undefined {
  return problems.find(p => p.id === id)
}

export function getProblemsByDifficulty(difficulty: 'easy' | 'medium' | 'hard'): Problem[] {
  return problems.filter(p => p.difficulty === difficulty)
}
