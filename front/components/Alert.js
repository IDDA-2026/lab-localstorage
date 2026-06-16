const styles = {
  success: "border-green-500/30 bg-green-500/10 text-green-200",
  error: "border-red-500/30 bg-red-500/10 text-red-200",
  warning: "border-amber-500/30 bg-amber-500/10 text-amber-200",
};

export default function Alert({ type = "error", children }) {
  return (
    <p
      role="alert"
      className={`rounded-lg border px-4 py-3 text-sm ${styles[type] ?? styles.error}`}
    >
      {children}
    </p>
  );
}
