import { Link } from 'react-router'

export function NotFoundPage({ message = "This page doesn't exist." }: { message?: string }) {
  return (
    <div className="not-found">
      <p className="eyebrow">Lost?</p>
      <h1 className="not-found__title">{message}</h1>
      <Link className="button" to="/">
        Back to all trips
      </Link>
    </div>
  )
}
