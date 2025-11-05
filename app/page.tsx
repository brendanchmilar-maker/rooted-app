export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#f2edf9] to-[#e9eefc] p-6">
      <div className="max-w-md w-full bg-white/90 backdrop-blur rounded-3xl shadow-xl border border-black/5 p-6 text-center">
        <img
          src="/rooted-logo.png"
          alt="Rooted logo"
          className="mx-auto h-24 w-24 mb-4"
        />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Rooted</h1>
        <p className="text-gray-700 mb-4">
          Build closeness with a 10-minute weekly ritual.
        </p>
        <p className="text-gray-500 text-sm">
          Private reflections, compassionate AI summaries, and a short
          read-together moment each week.
        </p>
      </div>
    </main>
  )
}
