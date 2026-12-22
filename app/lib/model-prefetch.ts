/** A speculative 3D model is optional; explicit specimen selection is never gated. */
export type ModelConnectionHint = { saveData?: boolean; effectiveType?: string };

export const MODEL_PREFETCH_DWELL_MS = 250;
export const MODEL_PREFETCH_LIMIT = 2;

export function canPrefetchModel(
  connection: ModelConnectionHint | undefined,
  attempted: number,
  active: boolean,
  alreadyPrefetched: boolean,
): boolean {
  return !active && !alreadyPrefetched && attempted < MODEL_PREFETCH_LIMIT &&
    connection?.saveData !== true &&
    !["slow-2g", "2g", "3g"].includes(connection?.effectiveType ?? "");
}

export function isDeliberateMouseHover(pointerType: string): boolean {
  return pointerType === "mouse";
}
