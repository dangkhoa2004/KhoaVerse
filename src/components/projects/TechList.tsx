export function TechList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-raised px-2.5 py-1 text-sm text-[#c4cee0]">
          {item}
        </li>
      ))}
    </ul>
  );
}
