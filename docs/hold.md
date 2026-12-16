# Holdbar.Hold

Keeps the bar open while it's mounted.

```ts
Holdbar.Hold(props: HoldbarHoldProps): JSX.Element
```

| Prop    | Type     | Required | Default |                                                        |
| ------- | -------- | -------- | ------- | ------------------------------------------------------ |
| `delay` | `number` |          | `0`     | milliseconds to wait before the hold counts, if at all |

Types: `HoldbarHoldProps`.

## Behavior

- Renders an empty, hidden `<span data-holdbar-hold>`.
- On mount it adds a hold, on unmount it removes it. Holds are counted: the bar closes when the last one is gone.
- With `delay`, the hold counts only once the delay has passed. Unmounted earlier, it never counted: a load faster than the delay never shows the bar. Once it counts, it acts as a hold mounted at that moment.
- `data-holdbar-hold` is on the `span` only while the hold counts. With a `delay` of `0` it is there from the first render, server HTML included; with a longer `delay` it is added after the wait, so the bar doesn't open before hydration.
- `delay` is read when the hold mounts: write it once. To use another delay, mount another hold.
- Holds register in a layout effect, so the bar reacts before the browser paints.
- Before hydration, the stylesheet opens the bar by itself as soon as a `[data-holdbar-hold]` is in the page. This covers server-rendered and streamed HTML.
- It can sit anywhere in the tree, inside or outside the `Holdbar`.
- Works from Server Components.

## Example

As a Suspense fallback:

```tsx
<Suspense fallback={<Holdbar.Hold />}>
  <Comments />
</Suspense>
```

While a request runs, showing the bar only if it takes longer than 300ms:

```tsx
const SaveButton = () => {
  const [isPending, startTransition] = useTransition();

  return (
    <button onClick={() => startTransition(save)}>
      Save
      {isPending && <Holdbar.Hold delay={300} />}
    </button>
  );
};
```
