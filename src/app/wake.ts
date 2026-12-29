/**
 * Keeps the device's screen on while it's wanted, using the Screen Wake Lock API.
 *
 * The browser drops the lock whenever the page is hidden, and may refuse it or withdraw it at
 * any time (low battery, battery saver). Failures are silent. There's no retry timer: it asks
 * again only when the page comes back into view or the user next taps or presses a key, which
 * also covers Safari wanting a tap first.
 */
export function createScreenWake(wakeLock: Pick<WakeLock, 'request'> | undefined) {
  let wanted = false;
  let lock: WakeLockSentinel | undefined;
  let pending = false;
  let askAgain = false;

  // Forgets the lock at once: it may only be marked released a moment later, and a trainer
  // opened in between must take a new one.
  function release() {
    lock?.release().catch(() => {});
    lock = undefined;
  }

  async function ask() {
    if (!wakeLock || !wanted || document.visibilityState !== 'visible' || (lock && !lock.released)) return;
    if (pending) {
      askAgain = true;
      return;
    }
    pending = true;
    askAgain = false;
    try {
      lock = await wakeLock.request('screen');
      if (!wanted) release();
    } catch {
      // Refused: the screen just times out as normal.
    }
    pending = false;
    if (askAgain) void ask();
  }

  const onVisibilityChange = () => void ask();
  const onInput = (e: Event) => {
    if (!(e as KeyboardEvent).repeat) void ask();
  };
  // On touch screens a pointerup, not a pointerdown, counts as the user's tap; click is for
  // browsers that only count that. Capturing, so nothing on the page can swallow them.
  const inputs = ['pointerup', 'click', 'keydown'];
  document.addEventListener('visibilitychange', onVisibilityChange);
  for (const type of inputs) document.addEventListener(type, onInput, true);

  return {
    setWanted(value: boolean) {
      wanted = value;
      if (wanted) void ask();
      else release();
    },
    /** Lets the screen go and stops listening. */
    stop() {
      wanted = false;
      release();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      for (const type of inputs) document.removeEventListener(type, onInput, true);
    },
  };
}
