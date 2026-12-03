/**
 * Tiny registry that lets React islands (nav, menu, buttons) talk to the
 * vanilla motion engine without importing it (so they stay small and the
 * engine can be code-split).
 */

type JumpHandler = (target: string) => boolean;
type LockHandler = (locked: boolean) => void;

let jumpHandler: JumpHandler | null = null;
let lockHandler: LockHandler | null = null;

export function setJumpHandler(h: JumpHandler | null) {
  jumpHandler = h;
}

/** Returns true when the engine handled the in-page jump (caller should preventDefault). */
export function requestJump(target: string) {
  return jumpHandler ? jumpHandler(target) : false;
}

export function setScrollLockHandler(h: LockHandler | null) {
  lockHandler = h;
}

export function setScrollLocked(locked: boolean) {
  if (lockHandler) lockHandler(locked);
  else document.documentElement.style.overflow = locked ? 'hidden' : '';
}
