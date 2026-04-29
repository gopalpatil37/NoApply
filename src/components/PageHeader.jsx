export default function PageHeader({ title, subtitle }) {
  return (
    <div className="bg-white border-b border-border px-6 py-7">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-txt">{title}</h1>
        {subtitle && <p className="text-sm text-txt-2 mt-1">{subtitle}</p>}
      </div>
    </div>
  )
}
