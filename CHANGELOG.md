# react-holdbar

## 1.0.4

### Patch Changes

- 4c1200a: Docs: the rules for agents move to `AGENTS.md`, and the README links the contributing guide.

## 1.0.3

### Patch Changes

- 218b120: Shared tooling: the scripts, the Prettier and ESLint configs and the release workflow now come from `@robertoattanasio/tools`.

## 1.0.2

### Patch Changes

- 40d8b8a: `--holdbar-height` and `--holdbar-fill-duration` written in `style` are no longer dropped: `style` is applied after the `height` and `fillDuration` props, and wins over them.

## 1.0.1

### Patch Changes

- f13e0d8: The docs ship in the package and can be imported: `react-holdbar/README.md`, `react-holdbar/docs/*`, `react-holdbar/package.json`. Every table of props says whether the prop is required, and the pages now cover what they left out: `children` and `style` on `Holdbar`, `delay` before hydration, and the exact shine color. The docs moved to [dev.robertoattanasio.com/en/react-holdbar](https://dev.robertoattanasio.com/en/react-holdbar).

## 1.0.0

### Major Changes

- First stable release. `Holdbar.Hold` takes a `delay`: the hold counts only after it, so a load faster than the delay never shows the bar. The bar starts from zero instead of 8%, and a shine crosses it while it loads, set with `--holdbar-shine` and `--holdbar-shine-duration`.
