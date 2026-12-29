import { PUZZLES } from './registry';
import { createScreenWake } from './wake';

class FakeLock {
  released = false;
  async release() {
    this.released = true;
  }
}

/** A stand-in for navigator.wakeLock whose answers each test gives by hand. */
function fakeWakeLock() {
  const requests: { grant: () => FakeLock; refuse: () => void }[] = [];
  return {
    requests,
    request: vi.fn(
      () =>
        new Promise<WakeLockSentinel>((resolve, reject) => {
          requests.push({
            grant: () => {
              const lock = new FakeLock();
              resolve(lock as unknown as WakeLockSentinel);
              return lock;
            },
            refuse: () => reject(new DOMException('no', 'NotAllowedError')),
          });
        }),
    ),
  };
}

const settle = () => new Promise((r) => setTimeout(r));

function setVisibility(state: DocumentVisibilityState) {
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => state });
  document.dispatchEvent(new Event('visibilitychange'));
}

const tap = () => {
  document.body.dispatchEvent(new Event('pointerup', { bubbles: true }));
};

afterEach(() => {
  delete (document as { visibilityState?: unknown }).visibilityState;
});

describe('screen wake', () => {
  let api: ReturnType<typeof fakeWakeLock>;
  let wake: ReturnType<typeof createScreenWake>;
  beforeEach(() => {
    api = fakeWakeLock();
    wake = createScreenWake(api);
  });
  afterEach(() => wake.stop());

  it('asks for the screen when wanted, without a tap', () => {
    expect(api.request).not.toHaveBeenCalled();
    wake.setWanted(true);
    expect(api.request).toHaveBeenCalledExactlyOnceWith('screen');
  });

  it('releases the lock when no longer wanted', async () => {
    wake.setWanted(true);
    const lock = api.requests[0].grant();
    await settle();
    expect(lock.released).toBe(false);
    wake.setWanted(false);
    expect(lock.released).toBe(true);
  });

  it('takes a new lock if wanted again while the old one is still being released', async () => {
    wake.setWanted(true);
    const lock = api.requests[0].grant();
    await settle();
    lock.release = () => new Promise(() => {});
    wake.setWanted(false);
    wake.setWanted(true);
    expect(api.request).toHaveBeenCalledTimes(2);
  });

  it('releases a lock that arrives after leaving', async () => {
    wake.setWanted(true);
    wake.setWanted(false);
    const lock = api.requests[0].grant();
    await settle();
    expect(lock.released).toBe(true);
    expect(api.request).toHaveBeenCalledTimes(1);
  });

  it('keeps the one lock when wanted again, whether pending or held', async () => {
    wake.setWanted(true);
    wake.setWanted(true);
    const lock = api.requests[0].grant();
    await settle();
    wake.setWanted(true);
    tap();
    expect(api.request).toHaveBeenCalledTimes(1);
    expect(lock.released).toBe(false);
  });

  it('keeps the pending lock after leaving and coming back before it arrives', async () => {
    wake.setWanted(true);
    wake.setWanted(false);
    wake.setWanted(true);
    const lock = api.requests[0].grant();
    await settle();
    expect(lock.released).toBe(false);
    expect(api.request).toHaveBeenCalledTimes(1);
  });

  it('asks again when the page comes back into view', async () => {
    wake.setWanted(true);
    const lock = api.requests[0].grant();
    await settle();
    setVisibility('hidden');
    lock.released = true; // the browser drops it
    expect(api.request).toHaveBeenCalledTimes(1);
    setVisibility('visible');
    expect(api.request).toHaveBeenCalledTimes(2);
  });

  it('does not ask when the page comes back into view if not wanted', () => {
    setVisibility('hidden');
    setVisibility('visible');
    tap();
    expect(api.request).not.toHaveBeenCalled();
  });

  it('waits until the page is visible to ask', () => {
    setVisibility('hidden');
    wake.setWanted(true);
    expect(api.request).not.toHaveBeenCalled();
    setVisibility('visible');
    expect(api.request).toHaveBeenCalledTimes(1);
  });

  it('asks again if the page came back into view while a request was failing', async () => {
    wake.setWanted(true);
    setVisibility('hidden');
    setVisibility('visible');
    expect(api.request).toHaveBeenCalledTimes(1);
    api.requests[0].refuse();
    await settle();
    expect(api.request).toHaveBeenCalledTimes(2);
    api.requests[1].refuse();
    await settle();
    expect(api.request).toHaveBeenCalledTimes(2);
  });

  it.each([
    ['tap', () => tap()],
    ['click', () => document.body.click()],
    ['key press', () => document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'a', bubbles: true }))],
  ])('after a refusal, asks again on the next %s and not on its own', async (_, act) => {
    wake.setWanted(true);
    api.requests[0].refuse();
    await settle();
    expect(api.request).toHaveBeenCalledTimes(1);
    act();
    expect(api.request).toHaveBeenCalledTimes(2);
  });

  it('after the device withdraws the lock, asks again on the next tap and not on its own', async () => {
    wake.setWanted(true);
    const lock = api.requests[0].grant();
    await settle();
    lock.released = true;
    await settle();
    expect(api.request).toHaveBeenCalledTimes(1);
    tap();
    expect(api.request).toHaveBeenCalledTimes(2);
  });

  it('ignores the repeats of a held key', async () => {
    wake.setWanted(true);
    api.requests[0].refuse();
    await settle();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', repeat: true }));
    expect(api.request).toHaveBeenCalledTimes(1);
  });

  it('does nothing, without errors, when the browser lacks the feature', () => {
    const none = createScreenWake(undefined);
    none.setWanted(true);
    tap();
    setVisibility('visible');
    none.setWanted(false);
    none.stop();
  });
});

describe('the app', () => {
  it('keeps the screen on in every trainer, and not on home or not-found', async () => {
    const api = fakeWakeLock();
    Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: api });
    document.body.innerHTML = '<main id="app"></main>';
    const go = async (hash: string) => {
      location.hash = hash;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
      await settle();
    };
    await import('../main');
    expect(api.request).not.toHaveBeenCalled();

    for (const away of ['#/', '#/nowhere']) {
      api.request.mockClear();
      api.requests.length = 0;
      const trainers = PUZZLES.flatMap((p) => p.trainers.map((t) => `#/${p.id}/${t.id}`));
      for (const hash of trainers) {
        await go(hash);
        expect(api.request).toHaveBeenCalledTimes(1);
        const lock = api.requests[0].grant();
        await settle();
        // On to another trainer: the same lock stays.
        await go(trainers.find((t) => t !== hash)!);
        expect(api.request).toHaveBeenCalledTimes(1);
        expect(lock.released).toBe(false);

        await go(away);
        expect(lock.released).toBe(true);
        api.request.mockClear();
        api.requests.length = 0;
      }
    }
  });
});
