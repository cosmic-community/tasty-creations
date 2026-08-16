interface DietaryBadgeProps {
  label: string
}

export default function DietaryBadge({ label }: DietaryBadgeProps) {
  if (!label) {
    return null
  }

  return (
    <span className="inline-block text-[11px] uppercase tracking-wider font-body text-taupe border border-taupe/30 px-2.5 py-1">
      {label}
    </span>
  )
}