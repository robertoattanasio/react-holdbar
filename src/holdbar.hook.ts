import { useLayoutEffect, useState, useSyncExternalStore } from "react";

import { HOLDBAR_STORE } from "./holdbar.store.js";

export const useHoldbar = (minVisible: number) => {
  const state = useSyncExternalStore(HOLDBAR_STORE.subscribe, HOLDBAR_STORE.getState, () => "idle");

  useLayoutEffect(() => HOLDBAR_STORE.setMinVisible(minVisible), [minVisible]);

  return { state, settle: HOLDBAR_STORE.settle };
};

export const useHoldbarHold = (delay: number) => {
  const [isHeld, setIsHeld] = useState(delay === 0);

  useLayoutEffect(() => {
    let held = delay === 0;
    if (held) HOLDBAR_STORE.hold();

    const timeout = window.setTimeout(() => {
      if (held) return;

      held = true;
      HOLDBAR_STORE.hold();
      setIsHeld(true);
    }, delay);

    return () => {
      window.clearTimeout(timeout);
      if (held) HOLDBAR_STORE.release();
      setIsHeld(delay === 0);
    };
  }, [delay]);

  return isHeld;
};
