# States

The bar is in one state at a time, written to `data-holdbar-state`.

| State       | The bar                                 |
| ----------- | --------------------------------------- |
| `idle`      | hidden                                  |
| `loading`   | visible, filling slowly up to 90%       |
| `finishing` | completes to full width, then fades out |

## Transitions

| From        | Event                                                                      | To          |
| ----------- | -------------------------------------------------------------------------- | ----------- |
| `idle`      | a hold counts: it mounts, or its `delay` passes                            | `loading`   |
| `loading`   | the last hold unmounts and `minVisible` has passed since `loading` started | `finishing` |
| `finishing` | the finish animation ends, and no hold is mounted                          | `idle`      |
| `finishing` | the finish animation ends, and a hold is mounted                           | `loading`   |

## Behavior

- A hold mounted during `finishing` doesn't interrupt it: the bar finishes, then opens again.
- The finish waits on a timer, even with `minVisible` at `0`: a hold that counts before it fires cancels it, so a hold that unmounts while another mounts keeps the bar in `loading`.
- `minVisible` counts from when `loading` started. When the bar opens again after `finishing`, it counts from that moment.
- The state lives outside React, in one store for the whole page.
