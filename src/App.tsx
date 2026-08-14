import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Articles from "./pages/Articles";
import CullingGame from "./pages/CullingGame";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/articles" element={<Articles />} />

        <Route path="/articles/culling-game" element={<CullingGame />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
