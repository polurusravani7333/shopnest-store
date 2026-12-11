import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="state-box not-found">
      <p className="big-code">404</p>
      <h2>This page doesn’t exist</h2>
      <p>The link may be broken, or the page may have moved.</p>
      <Link to="/" className="btn btn-primary">
        Go to the shop
      </Link>
    </div>
  );
}

export default NotFound;
