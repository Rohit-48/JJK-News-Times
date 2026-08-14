import { useEffect, useRef } from "react";
import "./App.css";
import gsap from "gsap";

function App() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!titleRef.current) return;

    gsap.from(titleRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    });
  }, []);
  return (
    <main className="min-h-screen flex items-center justify-center">
      <h1 ref={titleRef} className="text-6xl font-black">
        Jujutsu Chronicle
      </h1>
    </main>
  );
}

export default App;
