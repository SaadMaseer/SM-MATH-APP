# SM-MATH

SM-MATH is a responsive math-learning app with practice tools, saved progress, and interactive games, including math-based Tic-Tac-Toe, picture memory, and Brick Breaker. The app now starts from a React/Vite entry point and can be served as static files, which is a suitable foundation for a later Android WebView/Capacitor package.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; the static output is written to `dist/`.

## Migration note

The React app currently mounts the existing learning experience through a compatibility component so saved progress and established interactions continue to work while screens are migrated incrementally into React. Progress remains in the browser's `sm-math-progress-v1` local storage entry.
