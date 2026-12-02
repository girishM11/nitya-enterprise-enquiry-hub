/** Preserve the owner's requested direction: hide upwards, show downwards. */
export function headerHiddenAfterScroll(previousY: number, currentY: number, hidden: boolean): boolean {
  if (currentY <= 96) return false;
  if (Math.abs(currentY - previousY) < 8) return hidden;
  return currentY < previousY;
}