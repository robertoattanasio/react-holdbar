# Holdbar

The bar. Mount it once, near the root of the app.

```ts
Holdbar(props: HoldbarProps): JSX.Element
```

| Prop                       | Type                    | Required | Default |                                                                                           |
| -------------------------- | ----------------------- | -------- | ------- | ----------------------------------------------------------------------------------------- |
| `height`                   | `number`                |          |         | pixels, written to `--holdbar-height`                                                     |
| `fillDuration`             | `number`                |          |         | milliseconds the fill takes to reach 90%, written to `--holdbar-fill-duration`            |
| `minVisible`               | `number`                |          | `0`     | milliseconds the bar stays in `loading` at least, counted from when it opened             |
| `detachFromViewTransition` | `boolean`               |          | `false` | keeps the bar out of view transitions, see [stylesheet](./stylesheet.md#view-transitions) |
| `...rest`                  | `ComponentProps<"div">` |          |         | spread on the `<div>`, `ref` and `children` included                                      |

Types: `HoldbarProps`.

## Data attributes

| Attribute               | Value                                |                                                    |
| ----------------------- | ------------------------------------ | -------------------------------------------------- |
| `data-holdbar`          | `""`                                 | always present                                     |
| `data-holdbar-state`    | `"idle" \| "loading" \| "finishing"` | the current state, see [states](./states.md)       |
| `data-holdbar-detached` | `""`                                 | present only when `detachFromViewTransition` is on |

## Behavior

- Renders a `<div aria-hidden>`. The bar itself is its `::before`, drawn by the [stylesheet](./stylesheet.md).
- The bar is painted with `currentColor`: set `color` on it, with `style` or a class.
- `height` and `fillDuration` only set custom properties. Left out, the stylesheet's defaults apply, `2px` and `12s`, or the values set in your CSS.
- In `style`, `--holdbar-height` and `--holdbar-fill-duration` are always replaced by the props, even when the props are left out: set them in a stylesheet or through the props.
- The rest of `style` is kept, and so is `onAnimationEnd`: it is called after the bar has handled the event.
- `aria-hidden` and the `data-holdbar-*` attributes are set by the bar and win over the same props.
- `children` are rendered inside the `<div>`.
- `ref` reaches the `<div>`, as any other prop in React 19. Read from it, don't write to it: the `data-holdbar-*` attributes and the state belong to the bar.
- The state is global: every `Holdbar` in the page shows the same one. With more than one, the `minVisible` set last wins.
- The bar leaves `finishing` when its `holdbar-finish` animation ends. Without a mounted `Holdbar` to play it, the state stays in `finishing`.
- Works from Server Components: the part that needs the browser is a client component inside it.
- On the server, and during hydration, the state is `idle`.

## Example

```tsx
<Holdbar height={3} minVisible={300} className="text-sky-500" detachFromViewTransition />
```
