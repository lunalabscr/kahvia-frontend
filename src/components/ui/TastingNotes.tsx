interface TastingNotesProps {
  notes?: string[] | null;
  label: string;
  className?: string;
}

export default function TastingNotes({
  notes,
  label,
  className = "",
}: TastingNotesProps) {
  if (!notes?.length) return null;

  return (
    <ul aria-label={label} className={`flex flex-wrap gap-1.5 ${className}`}>
      {notes.map((note) => (
        <li
          key={note}
          className="rounded-full border-2 border-current px-[13px] py-1.5 text-[15px] leading-tight font-bold"
        >
          {note}
        </li>
      ))}
    </ul>
  );
}
