export default function LocationsLoading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-ivory">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-gold border-t-transparent rounded-full animate-spin" />
        <p className="font-body text-sm text-taupe tracking-wide">Loading locations…</p>
      </div>
    </div>
  )
}