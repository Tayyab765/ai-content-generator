import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-3xl font-bold text-text mb-2">Page Not Found</h2>
        <p className="text-text opacity-75 mb-8 max-w-md">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-gradient-to-r from-primary via-orange-400 to-yellow-300 text-white font-semibold rounded-xl hover:shadow-md transition-smooth"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
