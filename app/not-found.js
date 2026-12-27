import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center p-6 text-center">
      <div>
        <h1 className="text-8xl">404</h1>
        <p className="mt-3 text-zinc-400">That page is not on the card.</p>
        <Link href="/" className="mt-6 inline-block bg-red-600 px-6 py-3 font-bold uppercase">Back home</Link>
      </div>
    </main>
  );
}
