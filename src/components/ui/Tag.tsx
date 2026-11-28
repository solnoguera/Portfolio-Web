export function TagList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-border bg-surface/60 px-3 py-1 font-mono text-xs font-medium text-fg transition-colors hover:border-accent hover:text-accent"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
