import { Outlet, ScrollRestoration } from 'react-router'

/** Shared layout for every page. */
export default function App() {
  return (
    <div className="app">
      <Outlet />
      <ScrollRestoration />
    </div>
  )
}
