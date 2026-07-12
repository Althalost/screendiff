interface LegalSectionProps {
  title: string;
  children: React.ReactNode;
}

export default function LegalSection({ title, children }: LegalSectionProps) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-sm font-bold font-mono uppercase tracking-wider text-zinc-200">
        {title}
      </h2>
      <div className="flex flex-col gap-2 text-neutral-400">{children}</div>
    </section>
  );
}
