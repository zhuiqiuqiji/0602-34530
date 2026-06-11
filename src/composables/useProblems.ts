import { ref, computed } from 'vue'
import { problems, getProblemById } from '../data/problems'
import type { Problem } from '../data/problems'

export function useProblems() {
  const currentProblemId = ref(1)
  const completedProblems = ref<Set<number>>(new Set())

  const currentProblem = computed<Problem | undefined>(() => {
    return getProblemById(currentProblemId.value)
  })

  const totalProblems = computed(() => problems.length)

  const hasNextProblem = computed(() => {
    return currentProblemId.value < problems.length
  })

  const hasPrevProblem = computed(() => {
    return currentProblemId.value > 1
  })

  function nextProblem() {
    if (hasNextProblem.value) {
      currentProblemId.value++
    }
  }

  function prevProblem() {
    if (hasPrevProblem.value) {
      currentProblemId.value--
    }
  }

  function goToProblem(id: number) {
    const problem = getProblemById(id)
    if (problem) {
      currentProblemId.value = id
    }
  }

  function markCompleted(id: number) {
    completedProblems.value.add(id)
  }

  function isCompleted(id: number): boolean {
    return completedProblems.value.has(id)
  }

  return {
    currentProblemId,
    currentProblem,
    totalProblems,
    hasNextProblem,
    hasPrevProblem,
    nextProblem,
    prevProblem,
    goToProblem,
    markCompleted,
    isCompleted,
    problems,
  }
}
