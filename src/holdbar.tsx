import { HoldbarClient, HoldbarHold } from "./holdbar.client.js";

import type { HoldbarProps } from "./holdbar.type.js";

export const Holdbar = (props: HoldbarProps) => <HoldbarClient {...props} />;

Holdbar.Hold = HoldbarHold;
