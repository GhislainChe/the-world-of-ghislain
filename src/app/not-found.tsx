import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404 · Lost in the world</p>
      <h1>This page isn’t here yet.</h1>
      <Link href="/">Back to the beginning</Link>
    </main>
  );
}
