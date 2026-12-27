"use client";

export default function ErrorPage({ reset }) {
  return (
    <main className="grid min-h-svh place-items-center p-6 text-center">
      <div>
        <h1 className="text-5xl">Something went wrong</h1>
        <button type="button" onClick={reset} className="mt-6 bg-red-600 px-6 py-3 font-bold uppercase">Try again</button>
      </div>
    </main>
  );
}
