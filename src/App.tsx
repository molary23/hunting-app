import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Start from "./pages/Start";
import Office from "./pages/Office";
import Gym from "./pages/Gym";
import Treasure from "./pages/Treasure";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/start">Start</Link> |{" "}
        <Link to="/office">Office</Link> | <Link to="/gym">Gym</Link> |{" "}
        <Link to="/treasure">Treasure</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/start" element={<Start />} />
        <Route path="/office" element={<Office />} />
        <Route path="/gym" element={<Gym />} />
        <Route path="/treasure" element={<Treasure />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
