export const FieldLabel = ({ children, required, htmlFor }) => {
  const content = (
    <>
      {children}
      {required && <span aria-hidden="true" className="ml-0.5 text-destructive">*</span>}
    </>
  );
  const className = 'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground';
  return htmlFor
    ? <label htmlFor={htmlFor} className={className}>{content}</label>
    : <span className={className}>{content}</span>;
};
