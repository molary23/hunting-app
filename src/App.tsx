import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

const Start = lazy(() => import("./pages/Start"));
const Office = lazy(() => import("./pages/Office"));
const Gym = lazy(() => import("./pages/Gym"));
const Laundry = lazy(() => import("./pages/Laundry"));

import Home from "./pages/Home";

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/start" element={<Start />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/office" element={<Office />} />
            <Route path="/laundry" element={<Laundry />} />
            <Route path="/gym" element={<Gym />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
