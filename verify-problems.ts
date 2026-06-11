import { EMPTY, BLACK, WHITE } from './src/utils/constants'
import { getGroup, findEyes, isGroupAlive, checkWinCondition, isValidMove, placeStone, getTargetGroupStatus } from './src/utils/goRules'
import { problems } from './src/data/problems'
import type { Board, Position } from './src/utils/goRules'

console.log('=== 围棋题目验证 ===\n')

let allPassed = true

for (const problem of problems) {
  console.log(`第${problem.id}题: ${problem.name}`)
  console.log(`  难度: ${problem.difficulty}`)
  console.log(`  先手: ${problem.firstPlayer}`)
  console.log(`  目标: ${problem.goalType === 'kill' ? '杀棋' : '做活'}`)
  
  const board = problem.initialBoard
  const firstPos = problem.targetGroup[0]
  const targetColor = board[firstPos[0]][firstPos[1]]
  console.log(`  目标组颜色: ${targetColor === BLACK ? '黑' : targetColor === WHITE ? '白' : '空'}`)
  
  const { group, liberties } = getGroup(board, firstPos[0], firstPos[1])
  console.log(`  目标组棋子数: ${group.length}`)
  console.log(`  目标组气数: ${liberties.size}`)
  
  const eyes = findEyes(board, group)
  console.log(`  眼数: ${eyes.length}`)
  
  const alive = isGroupAlive(board, group)
  console.log(`  初始死活: ${alive ? '活棋' : '死棋'}`)
  
  console.log(`  解法步数: ${problem.solution.length}`)
  
  let validSolution = true
  let currentBoard = board.map(row => [...row]) as Board
  let currentPlayer = problem.firstPlayer === 'black' ? BLACK : WHITE
  
  for (let i = 0; i < problem.solution.length; i++) {
    const [x, y] = problem.solution[i]
    const stone = currentBoard[x][y]
    const status = stone === EMPTY ? '空 ✓' : stone === BLACK ? '黑 ✗' : '白 ✗'
    console.log(`  第${i+1}步 [${x},${y}]: ${status}`)
    
    if (stone !== EMPTY) {
      validSolution = false
      console.log(`    ✗ 位置已被占用!`)
    }
    
    if (validSolution && !isValidMove(currentBoard, x, y, currentPlayer)) {
      validSolution = false
      console.log(`    ✗ 非法落子!`)
    }
    
    if (validSolution) {
      const result = placeStone(currentBoard, x, y, currentPlayer)
      currentBoard = result.newBoard
      currentPlayer = currentPlayer === BLACK ? WHITE : BLACK
    }
  }
  
  if (validSolution) {
    const win = checkWinCondition(currentBoard, problem.goalType, problem.targetGroup)
    const status = getTargetGroupStatus(currentBoard, problem.targetGroup)
    console.log(`  落子后:`)
    console.log(`    通关判定: ${win ? '通关 ✓' : '未通关 ✗'}`)
    console.log(`    目标死活: ${status.isAlive ? '活' : '死'}`)
    console.log(`    剩余棋子: ${status.remainingStones}`)
    
    if (!win) {
      validSolution = false
    }
  }
  
  if (!validSolution) {
    allPassed = false
    console.log(`  ❌ 第${problem.id}题验证失败!`)
  } else {
    console.log(`  ✅ 第${problem.id}题验证通过!`)
  }
  
  console.log()
}

console.log('=== 验证总结 ===')
console.log(allPassed ? '✅ 所有题目验证通过!' : '❌ 部分题目验证失败!')
process.exit(allPassed ? 0 : 1)
