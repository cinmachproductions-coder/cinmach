export function createBottle(
  el: HTMLElement,
  url: string,
  options?: { background?: boolean; onReady?: () => void },
): { still(yaw: number, tilt: number, cap: number, sway?: number): string; dispose(): void };
