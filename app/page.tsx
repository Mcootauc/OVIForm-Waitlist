import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-xl space-y-8 text-center">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-navy">
            Valley Veterinary Hospital  Waitlist
          </h1>
          <p className="mt-4 text-lg text-muted">
            Welcome to our clinic. Please choose an option below.
          </p>
        </div>
        <div className="mt-8 space-y-4">
          <Link
            href="/checkin"
            className="flex w-full justify-center rounded-md bg-primary px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Check in for Visit
          </Link>
          <Link
            href="/login"
            className="flex w-full justify-center rounded-md bg-white px-4 py-3 text-sm font-semibold text-navy shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
          >
            Staff Login
          </Link>
        </div>
      </div>
    </div>
  );
}
