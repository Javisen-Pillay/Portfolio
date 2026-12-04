interface SectionHeadingProps {
  title: string
  subtitle?: string
}

export default function SectionHeading({
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="mb-10">
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
        {title}
      </h2>

      <div className="mt-3 h-1 w-12 rounded-full bg-blue-500" />

      {subtitle && (
        <p className="mt-4 text-[var(--muted)]">
          {subtitle}
        </p>
      )}
    </div>
  )
}
