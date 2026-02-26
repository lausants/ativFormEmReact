import "./Button.css";

export default function Button({ children, onClick, disabled, variant }) {
  return (
    <button
      className={`btn ${variant}`}
      onClick={onClick}
      disabled={disabled}
      type="button"
    >
      {children}
    </button>
  );
}