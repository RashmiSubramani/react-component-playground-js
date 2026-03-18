import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="not-found">
      <h2>404</h2>
      <p>The page you requested does not exist.</p>
      <Link to="/">← Go home</Link>
    </div>
  );
}
