"use client";

import type { CSSProperties } from "react";

import { useHoldbar, useHoldbarHold } from "./holdbar.hook.js";
import type { HoldbarHoldProps, HoldbarProps } from "./holdbar.type.js";

export const HoldbarClient = ({
  height,
  fillDuration,
  minVisible = 0,
  detachFromViewTransition = false,
  style,
  onAnimationEnd,
  children,
  ...rest
}: HoldbarProps) => {
  const { state, settle } = useHoldbar(minVisible);

  return (
    <div
      {...rest}
      style={
        {
          "--holdbar-height": height === undefined ? undefined : `${height}px`,
          "--holdbar-fill-duration": fillDuration === undefined ? undefined : `${fillDuration}ms`,
          ...style,
        } as CSSProperties
      }
      onAnimationEnd={(event) => {
        if (event.animationName === "holdbar-finish") settle();
        onAnimationEnd?.(event);
      }}
      aria-hidden={true}
      data-holdbar=""
      data-holdbar-state={state}
      data-holdbar-detached={detachFromViewTransition ? "" : undefined}
    >
      {children}
    </div>
  );
};

export const HoldbarHold = ({ delay = 0 }: HoldbarHoldProps) => {
  const isHeld = useHoldbarHold(delay);

  return <span hidden data-holdbar-hold={isHeld ? "" : undefined} />;
};
