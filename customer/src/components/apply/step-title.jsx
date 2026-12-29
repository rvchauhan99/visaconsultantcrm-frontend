/** Title of an apply step. The page moves focus to it when the step opens. */
export default function StepTitle({ title, focus = true, children }) {
  return (
    <div className="text-center mb-6">
      <h2
        tabIndex={focus ? -1 : undefined}
        data-apply-step-heading={focus ? "" : undefined}
        className="text-2xl font-semibold text-ink outline-none"
      >
        {title}
      </h2>
      <p className="text-sm text-ink-muted mt-1.5 text-balance">{children}</p>
    </div>
  );
}
