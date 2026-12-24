export function inducedSaving(nBirds, sMax = 0.72) {
  const n = Math.max(1, Math.floor(Number(nBirds) || 1));
  if (n === 1) return 0;
  return sMax * (1 - 1 / Math.pow(n, 0.78));
}
export function totalDragRatio(nBirds, indShare = 0.62, sMax = 0.72) {
  return Math.max(0.25, 1 - indShare * inducedSaving(nBirds, sMax));
}
export function rangeMultiple(nBirds, indShare = 0.62, sMax = 0.72) {
  return 1 / totalDragRatio(nBirds, indShare, sMax);
}
