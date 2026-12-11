function Loader({ message = "Loading…" }) {
  return (
    <div className="state-box" role="status">
      <div className="spinner" aria-hidden="true"></div>
      <p>{message}</p>
    </div>
  );
}

export default Loader;
