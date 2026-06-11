import { EMPTY, BLACK, WHITE, DIRECTIONS } from './src/utils/constants'
import { getGroup, findEyes, isGroupAlive, isRealEye, checkWinCondition, isValidMove, placeStone, getTargetGroupStatus } from './src/utils/goRules'
import { problems } from './src/data/problems'
import type { Board, Position } from './src/utils/goRules'

console.log('=== 深度调试问题 2 ===\n')

const problem2 = problems[1]
const board2 = problem2.initialBoard.map(row => [...row]) as Board
const move = problem2.solution[0]
const result = placeStone(board2, move[0], move[1], BLACK)
const newBoard = result.newBoard

const startPos = problem2.targetGroup[0]
const { group: afterGroup } = getGroup(newBoard, startPos[0], startPos[1])

console.log(`组内棋子数: ${afterGroup.length}`)
console.log(`组内棋子位置:`)
const sortedGroup = [...afterGroup].sort((a, b) => a[0] - b[0] || a[1] - b[1])
for (const [x, y] of sortedGroup) {
  console.log(`  [${x}, ${y}]`)
}

// 手动检查 [3,3] 和 [3,5]
console.log('\n--- 手动检查候选眼位 ---')

function checkCandidate(board: Board, group: Position[], x: number, y: number) {
  console.log(`\n检查 [${x}, ${y}]:`)
  console.log(`  是否为空: ${board[x][y] === EMPTY ? '是' : '否'}`)
  
  const groupSet = new Set(group.map(([gx, gy]) => `${gx},${gy}`))
  
  console.log(`  四个邻点:`)
  for (const [dx, dy] of DIRECTIONS) {
    const nx = x + dx
    const ny = y + dy
    if (nx < 0 || nx >= 9 || ny < 0 || ny >= 9) {
      console.log(`    [${dx > 0 ? '+' : ''}${dx},${dy > 0 ? '+' : ''}${dy}]: 边界`)
    } else {
      const stone = board[nx][ny]
      const inGroup = groupSet.has(`${nx},${ny}`)
      const stoneStr = stone === EMPTY ? '空' : stone === BLACK ? '黑' : '白'
      console.log(`    [${nx},${ny}]: ${stoneStr} ${inGroup ? '(在组内)' : '(不在组内)'}`)
    }
  }
  
  // 检查空组
  const { group: emptyGroup } = getGroup(board, x, y)
  console.log(`  空组大小: ${emptyGroup.length}`)
  
  // 模拟 findEyes 的 isSurrounded 检查
  const isSurrounded = emptyGroup.every(([ex, ey]) => {
    for (const [edx, edy] of DIRECTIONS) {
      const nnx = ex + edx
      const nny = ey + edy
      if (nnx < 0 || nnx >= 9 || nny < 0 || nny >= 9) continue
      if (board[nnx][nny] === EMPTY) continue
      if (!groupSet.has(`${nnx},${nny}`)) return false
    }
    return true
  })
  console.log(`  isSurrounded: ${isSurrounded}`)
  console.log(`  符合眼条件: ${isSurrounded && emptyGroup.length === 1 ? '是' : '否'}`)
}

checkCandidate(newBoard, afterGroup, 3, 3)
checkCandidate(newBoard, afterGroup, 3, 5)

// 检查 findEyes 的实际行为
console.log('\n--- 模拟 findEyes 执行 ---')
const eyes: Position[] = []
const groupSet = new Set(afterGroup.map(([x, y]) => `${x},${y}`))
const checked = new Set<string>()
let emptyNeighborCount = 0

for (const [gx, gy] of afterGroup) {
  for (const [dx, dy] of DIRECTIONS) {
    const nx = gx + dx
    const ny = gy + dy
    const key = `${nx},${ny}`
    if (nx < 0 || nx >= 9 || ny < 0 || ny >= 9) continue
    if (newBoard[nx][ny] !== EMPTY) continue
    emptyNeighborCount++
    
    if (checked.has(key)) {
      console.log(`  跳过已检查的空点 [${nx}, ${ny}]`)
      continue
    }
    
    console.log(`  发现空邻点 [${nx}, ${ny}] (来自 [${gx}, ${gy}])`)
    
    const { group: emptyGroup } = getGroup(newBoard, nx, ny)
    emptyGroup.forEach(([ex, ey]) => checked.add(`${ex},${ey}`))
    console.log(`    空组大小: ${emptyGroup.length}`)
    
    const isSurrounded = emptyGroup.every(([ex, ey]) => {
      for (const [edx, edy] of DIRECTIONS) {
        const nnx = ex + edx
        const nny = ey + edy
        if (nnx < 0 || nnx >= 9 || nny < 0 || nny >= 9) continue
        if (newBoard[nnx][nny] === EMPTY) continue
        if (!groupSet.has(`${nnx},${nny}`)) return false
      }
      return true
    })
    
    console.log(`    isSurrounded: ${isSurrounded}`)
    
    if (isSurrounded && emptyGroup.length === 1) {
      eyes.push(emptyGroup[0])
      console.log(`    ✓ 识别为眼: [${emptyGroup[0][0]}, ${emptyGroup[0][1]}]`)
    }
  }
}

console.log(`\n总空邻点数量: ${emptyNeighborCount}`)
console.log(`识别到的眼数: ${eyes.length}`)
console.log(`眼位: ${eyes.map(e => `[${e[0]},${e[1]}]`).join(', ')}`)
