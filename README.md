# React Router vs TanStack Router

The same small app built twice, so you can compare the two routers side by side.

- `react-router/` uses `react-router-dom`
- `tanstack-router/` uses `@tanstack/react-router` (code-based routing)

Both apps have:

- `/` shows "Hello World"
- `/about` shows "About"
- `/dashboard` is a nested layout with its own `Outlet`, with `/dashboard` (overview) and `/dashboard/settings` as children

Each folder is an independent Vite app. Run one at a time:

```
cd react-router      # or tanstack-router
npm install
npm run dev
```

Start with `src/main.jsx` in each folder.
