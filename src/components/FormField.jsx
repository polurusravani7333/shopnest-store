// One labelled input with its error message underneath.
function FormField({ id, label, error, children }) {
  return (
    <div className={error ? "form-field has-error" : "form-field"}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <span className="field-error" id={`${id}-error`}>
          {error}
        </span>
      )}
    </div>
  );
}

export default FormField;
