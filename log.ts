export function field(label: string, value: string | number): string {
  return `${label.padEnd(8, " ")}${value}`;
}

export function count(n: number, noun: string): string {
  return `${n} ${noun}${n === 1 ? "" : "s"}`;
}

export function rule(width = 24): string {
  return "-".repeat(width);
}