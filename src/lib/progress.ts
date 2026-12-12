import { missions, requirements, type Requirement } from '../data/game'
import type { ProgressState } from '../store/progress'

export function cardSetValue(state: ProgressState) {
  return Object.values(state.cardSets).filter(Boolean).length
}

export function requirementValue(req: Requirement, state: ProgressState) {
  if (req.kind === 'story') {
    return missions.filter((mission) => state.missions[mission.id]).length
  }
  if (req.kind === 'sets') return cardSetValue(state)
  return state.counts[req.id] ?? 0
}

export function isRequirementComplete(req: Requirement, state: ProgressState) {
  return requirementValue(req, state) >= req.target
}

export function completionPercent(state: ProgressState) {
  const total = requirements.reduce((sum, req) => {
    const value = Math.min(requirementValue(req, state) / req.target, 1)
    return sum + req.weight * value
  }, 0)
  return Math.round(total * 10) / 10
}

export function storyProgress(state: ProgressState) {
  const done = missions.filter((mission) => state.missions[mission.id]).length
  return { done, total: missions.length, percent: Math.round((done / missions.length) * 100) }
}

export function groupProgress(state: ProgressState, group: Requirement['group']) {
  const groupReqs = requirements.filter((req) => req.group === group)
  const earned = groupReqs.reduce(
    (sum, req) => sum + req.weight * Math.min(requirementValue(req, state) / req.target, 1),
    0,
  )
  const weight = groupReqs.reduce((sum, req) => sum + req.weight, 0)
  return { percent: weight ? Math.round((earned / weight) * 100) : 0, earned, weight }
}

export function completedLines(state: ProgressState) {
  return requirements.filter((req) => isRequirementComplete(req, state)).length
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat('en-US').format(value)
}

export function formatValue(req: Requirement, value: number) {
  if (req.kind === 'money') {
    return value >= 1000 ? `$${formatNumber(value)}` : `$${value}`
  }
  return formatNumber(value)
}
