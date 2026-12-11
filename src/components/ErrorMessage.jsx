function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state-box error-box" role="alert">
      <h2>Products couldn’t be loaded</h2>
      <p>{message} Check your internet connection and try again.</p>
      {onRetry && (
        <button className="btn btn-primary" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
