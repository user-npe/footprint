interface Point {
  x: number
  y: number
}

export function getCurvature(from: Point, to: Point): number {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const dist = Math.sqrt(dx * dx + dy * dy)

  if (dist < 200) return 0.3    // short distance
  if (dist < 500) return 0.5    // medium distance
  return 0.7                     // long distance
}

export function buildArcPath(from: Point, to: Point, curvature: number): string {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const dist = Math.sqrt(dx * dx + dy * dy)

  if (dist < 2) return ''

  // midpoint
  const mx = (from.x + to.x) / 2
  const my = (from.y + to.y) / 2

  // perpendicular direction (normalized)
  const perpX = -dy / dist
  const perpY = dx / dist

  // control point = midpoint + perpendicular offset
  const offset = curvature * dist
  const cpx = mx + perpX * offset
  const cpy = my + perpY * offset

  return `M ${from.x} ${from.y} Q ${cpx} ${cpy} ${to.x} ${to.y}`
}
