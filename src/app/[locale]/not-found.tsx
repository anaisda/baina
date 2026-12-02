import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="text-center">
        <div className="text-8xl font-black text-[#265cc0]/20 mb-6">404</div>
        <h1 className="text-h2 text-[#0f172a] mb-3">Page not found</h1>
        <p className="text-[#94a3b8] mb-8">The page you are looking for does not exist.</p>
        <Link href="/" className="btn-primary">Back to Home</Link>
      </div>
    </div>
  )
}
