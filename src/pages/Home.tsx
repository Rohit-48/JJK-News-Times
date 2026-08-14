function Home() {
  return (
    <main className="min-h-screen p-6 md:p-12">
      <div className="mx-auto max-w-7xl">
        <div className="font-mono text-xs tracking-widest">
          ISSUE 001 · SPECIAL EDITION
        </div>

        <div className="rule-thick my-4" />

        <h1 className="font-ouroboros text-6xl  tracking-tight md:text-9xl">
          JUJUTSU
          <br />
          CHRONICLE
        </h1>

        <div className="rule my-6" />

        <div className="flex items-center justify-between">
          <p className="font-mono text-xs">CULLING GAME ARCHIVE</p>

          <p className="font-mono text-xs">14 AUG 2026</p>
        </div>

        <div className="rule-soft my-8" />

        <p className="max-w-2xl font-display text-2xl leading-relaxed md:text-4xl">
          A record of the sorcerers, colonies, rules and battles that shaped the
          Culling Game.
        </p>
      </div>
    </main>
  );
}

export default Home;
