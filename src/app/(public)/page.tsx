export default function HomePage() {
  return (
    <main className="landing-shell">
      <section className="landing-card" aria-labelledby="wordmark">
        <p className="eyebrow">A personal world, in progress</p>
        <h1 id="wordmark">
          ghislain<span aria-hidden="true">.</span>
        </h1>
        <p className="tagline">I build what people use and feel.</p>
        <p className="status">The world is taking shape.</p>
      </section>
    </main>
  );
}
