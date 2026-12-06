// BrainBarter's stack as a definition list (label, then what was used). AI comes first.
export default function StackList({ items }) {
  return (
    <dl className="spec" data-rv style={{ '--d': '.15s' }}>
      {items.map((s) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
