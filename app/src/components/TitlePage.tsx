interface TitlePageProps {
  title: string;
  label: string;
  className?: string;
}

export const TitlePage = ({ title, label, className }: TitlePageProps) => {
  return (
    <div className={className}>
      <p className="text-xs uppercase tracking-[0.2em] text-(--accent) font-semibold mb-2">{label}</p>
      <h1 className="font-(family-name:--serif) text-4xl md:text-5xl font-bold leading-tight mb-8">{title}</h1>
    </div>
  )
}
