# React Holdbar

`react-holdbar` adds a loading bar to the top of your React app. Mount `Holdbar.Hold` while something is loading, wherever it makes sense in your component tree. The bar opens when the first hold appears and closes after the last one disappears. It can also appear before hydration: the stylesheet detects holds in the page without waiting for JavaScript.

Package: [npmjs.com/package/react-holdbar](https://www.npmjs.com/package/react-holdbar)

Documentation: [dev.robertoattanasio.com/en/react-holdbar](https://dev.robertoattanasio.com/en/react-holdbar)

## Installation

```sh
npm install react-holdbar
```

React 19 and React DOM 19 are required as peer dependencies.

Import the stylesheet once in your app's entry point or main stylesheet:

```ts
import "react-holdbar/holdbar.css";
```

Then mount the bar near the app root and set its color:

```tsx
import { Holdbar } from "react-holdbar";

<Holdbar style={{ color: "royalblue" }} />;
```

## API

The package includes the bar, the hold that keeps it open, and the stylesheet that draws it. The guides explain each part in more detail:

- [Holdbar](./docs/holdbar.md): the bar, mounted once near the root
- [Holdbar.Hold](./docs/hold.md): keeps the bar open while it's mounted
- [States](./docs/states.md): how the bar moves from one state to the next
- [Stylesheet](./docs/stylesheet.md): custom properties, animations, reduced motion, view transitions

## Contributing

See the [contributing guide](https://github.com/robertoattanasio/.github/blob/master/CONTRIBUTING.md): how to report a bug, write an issue and submit a pull request.

## License

[MIT](./LICENSE)
