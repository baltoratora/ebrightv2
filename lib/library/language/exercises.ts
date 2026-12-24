// The order matches the quantifiers in the meaning lab.
export function evaluateBoxes(boxes: boolean[]) {
  return [boxes.every(Boolean), boxes.some(Boolean), !boxes.some(Boolean)];
}

export function breakLine(words: string[], position: number) {
  return [words.slice(0, position).join(" "), words.slice(position).join(" ")];
}
