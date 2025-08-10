export default function Section({ title, children, id, ...props }) {
  return (
    <session id={id} {...props}>
      <h2>{title}</h2>
      {children}
    </session>
  );
}
