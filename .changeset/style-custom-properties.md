---
"react-holdbar": patch
---

`--holdbar-height` and `--holdbar-fill-duration` written in `style` are no longer dropped: `style` is applied after the `height` and `fillDuration` props, and wins over them.
