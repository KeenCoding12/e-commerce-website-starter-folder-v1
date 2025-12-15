import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen  bg-white px-4">
      <h1 className="text-6xl font-extrabold text-amber-500 mb-4">404</h1>
      <h2 className="text-3xl md:text-4xl font-semibold mb-2 text-center">
        Oops! Page not found
      </h2>
      <p className="text-gray-400 mb-6 text-center max-w-md">
        The resource you are looking for might have been removed, had its name
        changed, or is temporarily unavailable.
      </p>
      <Link href="/" className="btn-primary">
        Return Home
      </Link>
    </div>
  );
}
