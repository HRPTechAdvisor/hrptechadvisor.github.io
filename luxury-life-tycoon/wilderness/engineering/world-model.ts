export interface WorldSurvey { readonly id: string; readonly gravity: number; readonly radius: number; }
export function orbitalSpeed(mu: number, radius: number): number {
  return Number.isFinite(mu) && Number.isFinite(radius) && mu >= 0 && radius > 0 ? Math.sqrt(mu / radius) : 0;
}
