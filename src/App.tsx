import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

const Start = lazy(() => import("./pages/Start"));
const Office = lazy(() => import("./pages/Office"));
const Gym = lazy(() => import("./pages/Gym"));

import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/start">Start</Link> |{" "}
        <Link to="/office">Office</Link> | <Link to="/gym">Gym</Link>
      </nav>
      <Suspense fallback="<div>Loading...</div>">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/start" element={<Start />} />
          <Route path="/office" element={<Office />} />
          <Route path="/gym" element={<Gym />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
