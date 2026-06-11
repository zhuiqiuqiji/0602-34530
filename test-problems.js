const { EMPTY, BLACK, WHITE } = require('./src/utils/constants')
const { getGroup, findEyes, isGroupAlive, checkWinCondition, isValidMove, placeStone } = require('./src/utils/goRules')
const { problems } = require('./src/data/problems')

console.log('=== 题目验证 ===\n')

for (const problem of problems) {
  console.log(`第${problem.id}题: ${problem.name}`)
  console.log(`  难度: ${problem.difficulty}`)
  console.log(`  先手: ${problem.firstPlayer}`)
  console.log(`  目标: ${problem.goalType}`)
  
  const board = problem.initialBoard
  const targetColor = board[problem.targetGroup[0][0]][problem.targetGroup[1][0]]
  console.log(`  目标组颜色: ${targetColor === BLACK ? '黑' : '白'}`)
  
  const { group, liberties } = getGroup(board, problem.targetGroup[0][0], problem.targetGroup[0][1])
  console.log(`  目标组棋子数: ${group.length}`)
  console.log(`  目标组气数: ${liberties.size}`)
  
  const eyes = findEyes(board, group)
  console.log(`  眼数: ${eyes.length}`)
  
  const alive = isGroupAlive(board, group)
  console.log(`  初始状态: ${alive ? '活棋' : '死棋'}`)
  
  console.log(`  解法步数: ${problem.solution.length}`)
  
  let validSolution = true
  let currentBoard = board.map(row => [...row])
  let currentPlayer = problem.firstPlayer === 'black' ? BLACK : WHITE
  
  for (let i = 0; i < problem.solution.length; i++) {
    const [x, y] = problem.solution[i]
    const stone = currentBoard[x][y]
    console.log(`  第${i+1}步 [${x},${y}]: ${stone === EMPTY ? '空 ✓' : stone === BLACK ? '黑 ✗' : '白 ✗'}`)
    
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
    console.log(`  落子后判定: ${win ? '通关 ✓' : '未通关 ✗'}`)
    
    const { group: finalGroup, liberties: finalLiberties } = getGroup(currentBoard, problem.targetGroup[0][0], problem.targetGroup[0][1])
    const finalEyes = findEyes(currentBoard, finalGroup)
    const finalAlive = isGroupAlive(currentBoard, finalGroup)
    console.log(`    最终气数: ${finalLiberties.size}`)
    console.log(`    最终眼数: ${finalEyes.length}`)
    console.log(`    最终死活: ${finalAlive ? '活' : '死'}`)
  }
  
  console.log()
}

console.log('=== 验证结束 ===')
