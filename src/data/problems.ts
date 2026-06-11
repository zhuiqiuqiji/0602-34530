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

// 第1题：入门打吃（黑先杀棋）
// 三个白子被围，只剩一口气，黑下在 [4,4] 提掉白棋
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
problem1Board[3][5] = BLACK
problem1Board[4][5] = BLACK

// 第2题：入门做活（黑先做活）
// 黑棋被围，有一个直三眼位，黑下在中心 [3,4] 做出两眼活棋
const problem2Board = create9x9Board()
// 黑棋 - 围成直三眼
problem2Board[2][2] = BLACK
problem2Board[2][3] = BLACK
problem2Board[2][4] = BLACK
problem2Board[2][5] = BLACK
problem2Board[2][6] = BLACK
problem2Board[3][2] = BLACK
problem2Board[3][6] = BLACK
problem2Board[4][2] = BLACK
problem2Board[4][3] = BLACK
problem2Board[4][4] = BLACK
problem2Board[4][5] = BLACK
problem2Board[4][6] = BLACK
// 白棋 - 外围包围
problem2Board[1][2] = WHITE
problem2Board[1][3] = WHITE
problem2Board[1][4] = WHITE
problem2Board[1][5] = WHITE
problem2Board[1][6] = WHITE
problem2Board[5][2] = WHITE
problem2Board[5][3] = WHITE
problem2Board[5][4] = WHITE
problem2Board[5][5] = WHITE
problem2Board[5][6] = WHITE
problem2Board[2][1] = WHITE
problem2Board[3][1] = WHITE
problem2Board[4][1] = WHITE
problem2Board[2][7] = WHITE
problem2Board[3][7] = WHITE
problem2Board[4][7] = WHITE

// 第3题：角上杀棋（白先杀棋）
// 角上黑棋L形，被围后只剩 [2,2] 一口气，白下在 [2,2] 提掉黑棋
const problem3Board = create9x9Board()
// 黑棋 - 角上L形三颗
problem3Board[1][1] = BLACK
problem3Board[1][2] = BLACK
problem3Board[2][1] = BLACK
// 白棋 - 包围
problem3Board[0][1] = WHITE
problem3Board[0][2] = WHITE
problem3Board[0][3] = WHITE
problem3Board[1][0] = WHITE
problem3Board[2][0] = WHITE
problem3Board[1][3] = WHITE
problem3Board[3][1] = WHITE
problem3Board[3][2] = WHITE

// 第4题：点眼杀棋（黑先杀棋）
// 白棋被围，有一个直三大眼，黑下在中心 [3,4] 点眼杀死白棋
const problem4Board = create9x9Board()
// 白棋 - 围成直三眼
problem4Board[2][2] = WHITE
problem4Board[2][3] = WHITE
problem4Board[2][4] = WHITE
problem4Board[2][5] = WHITE
problem4Board[2][6] = WHITE
problem4Board[3][2] = WHITE
problem4Board[3][6] = WHITE
problem4Board[4][2] = WHITE
problem4Board[4][3] = WHITE
problem4Board[4][4] = WHITE
problem4Board[4][5] = WHITE
problem4Board[4][6] = WHITE
// 黑棋 - 外围包围
problem4Board[1][2] = BLACK
problem4Board[1][3] = BLACK
problem4Board[1][4] = BLACK
problem4Board[1][5] = BLACK
problem4Board[1][6] = BLACK
problem4Board[5][2] = BLACK
problem4Board[5][3] = BLACK
problem4Board[5][4] = BLACK
problem4Board[5][5] = BLACK
problem4Board[5][6] = BLACK
problem4Board[2][1] = BLACK
problem4Board[3][1] = BLACK
problem4Board[4][1] = BLACK
problem4Board[2][7] = BLACK
problem4Board[3][7] = BLACK
problem4Board[4][7] = BLACK

// 第5题：做眼活棋（黑先做活）
// 黑棋被围，有一个竖直方向的直三眼位，黑下在 [3,3] 做出两眼活棋
const problem5Board = create9x9Board()
// 黑棋 - 围成竖直直三眼
problem5Board[1][2] = BLACK
problem5Board[2][2] = BLACK
problem5Board[3][2] = BLACK
problem5Board[4][2] = BLACK
problem5Board[5][2] = BLACK
problem5Board[1][4] = BLACK
problem5Board[2][4] = BLACK
problem5Board[3][4] = BLACK
problem5Board[4][4] = BLACK
problem5Board[5][4] = BLACK
problem5Board[1][3] = BLACK
problem5Board[5][3] = BLACK
// 白棋 - 外围包围
problem5Board[0][2] = WHITE
problem5Board[0][3] = WHITE
problem5Board[0][4] = WHITE
problem5Board[6][2] = WHITE
problem5Board[6][3] = WHITE
problem5Board[6][4] = WHITE
problem5Board[1][1] = WHITE
problem5Board[2][1] = WHITE
problem5Board[3][1] = WHITE
problem5Board[4][1] = WHITE
problem5Board[5][1] = WHITE
problem5Board[1][5] = WHITE
problem5Board[2][5] = WHITE
problem5Board[3][5] = WHITE
problem5Board[4][5] = WHITE
problem5Board[5][5] = WHITE

// 第6题：复杂杀棋（黑先杀棋）
// 白棋被围，有一个花五大眼（十字形五目），黑下在中心 [4,4] 点眼杀死白棋
const problem6Board = create9x9Board()
// 白棋 - 外围方框（形成大眼的边界）
problem6Board[2][2] = WHITE
problem6Board[2][3] = WHITE
problem6Board[2][4] = WHITE
problem6Board[2][5] = WHITE
problem6Board[2][6] = WHITE
problem6Board[3][2] = WHITE
problem6Board[4][2] = WHITE
problem6Board[5][2] = WHITE
problem6Board[3][6] = WHITE
problem6Board[4][6] = WHITE
problem6Board[5][6] = WHITE
problem6Board[6][2] = WHITE
problem6Board[6][3] = WHITE
problem6Board[6][4] = WHITE
problem6Board[6][5] = WHITE
problem6Board[6][6] = WHITE
// 白棋 - 内部十字的四臂（形成花五眼的边界）
problem6Board[3][3] = WHITE
problem6Board[3][5] = WHITE
problem6Board[5][3] = WHITE
problem6Board[5][5] = WHITE
// 黑棋 - 外围包围
problem6Board[1][2] = BLACK
problem6Board[1][3] = BLACK
problem6Board[1][4] = BLACK
problem6Board[1][5] = BLACK
problem6Board[1][6] = BLACK
problem6Board[7][2] = BLACK
problem6Board[7][3] = BLACK
problem6Board[7][4] = BLACK
problem6Board[7][5] = BLACK
problem6Board[7][6] = BLACK
problem6Board[2][1] = BLACK
problem6Board[3][1] = BLACK
problem6Board[4][1] = BLACK
problem6Board[5][1] = BLACK
problem6Board[6][1] = BLACK
problem6Board[2][7] = BLACK
problem6Board[3][7] = BLACK
problem6Board[4][7] = BLACK
problem6Board[5][7] = BLACK
problem6Board[6][7] = BLACK

export const problems: Problem[] = [
  {
    id: 1,
    difficulty: 'easy',
    name: '入门打吃',
    boardSize: 9,
    firstPlayer: 'black',
    goalType: 'kill',
    targetGroup: [[3, 3], [3, 4], [4, 3]],
    initialBoard: problem1Board,
    solution: [[4, 4]],
    description: '黑先，一步提掉白棋。找到白棋仅剩的一口气。',
  },
  {
    id: 2,
    difficulty: 'easy',
    name: '入门做活',
    boardSize: 9,
    firstPlayer: 'black',
    goalType: 'live',
    targetGroup: [
      [2, 2], [2, 3], [2, 4], [2, 5], [2, 6],
      [3, 2], [3, 6],
      [4, 2], [4, 3], [4, 4], [4, 5], [4, 6],
    ],
    initialBoard: problem2Board,
    solution: [[3, 4]],
    description: '黑先，做出两眼活棋。找到直三眼的中心点。',
  },
  {
    id: 3,
    difficulty: 'easy',
    name: '角上杀棋',
    boardSize: 9,
    firstPlayer: 'white',
    goalType: 'kill',
    targetGroup: [[1, 1], [1, 2], [2, 1]],
    initialBoard: problem3Board,
    solution: [[2, 2]],
    description: '白先，杀死角上的黑棋。找到黑棋仅剩的一口气。',
  },
  {
    id: 4,
    difficulty: 'medium',
    name: '点眼杀棋',
    boardSize: 9,
    firstPlayer: 'black',
    goalType: 'kill',
    targetGroup: [
      [2, 2], [2, 3], [2, 4], [2, 5], [2, 6],
      [3, 2], [3, 6],
      [4, 2], [4, 3], [4, 4], [4, 5], [4, 6],
    ],
    initialBoard: problem4Board,
    solution: [[3, 4]],
    description: '黑先，点眼杀死白棋。占据直三眼的中心点。',
  },
  {
    id: 5,
    difficulty: 'medium',
    name: '做眼活棋',
    boardSize: 9,
    firstPlayer: 'black',
    goalType: 'live',
    targetGroup: [
      [1, 2], [2, 2], [3, 2], [4, 2], [5, 2],
      [1, 4], [2, 4], [3, 4], [4, 4], [5, 4],
      [1, 3], [5, 3],
    ],
    initialBoard: problem5Board,
    solution: [[3, 3]],
    description: '黑先，做活被包围的黑棋。找到竖直直三眼的中心点。',
  },
  {
    id: 6,
    difficulty: 'hard',
    name: '复杂杀棋',
    boardSize: 9,
    firstPlayer: 'black',
    goalType: 'kill',
    targetGroup: [
      [2, 2], [2, 3], [2, 4], [2, 5], [2, 6],
      [3, 2], [3, 3], [3, 5], [3, 6],
      [4, 2], [4, 6],
      [5, 2], [5, 3], [5, 5], [5, 6],
      [6, 2], [6, 3], [6, 4], [6, 5], [6, 6],
    ],
    initialBoard: problem6Board,
    solution: [[4, 4]],
    description: '黑先，杀死白棋大龙。找到花五眼的中心点。',
  },
]

export function getProblemById(id: number): Problem | undefined {
  return problems.find(p => p.id === id)
}

export function getProblemsByDifficulty(difficulty: 'easy' | 'medium' | 'hard'): Problem[] {
  return problems.filter(p => p.difficulty === difficulty)
}
