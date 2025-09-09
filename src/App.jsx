import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./HomePage";
import BreedManager from "./BreedManager";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/breeds" element={<BreedManager />} />
      </Routes>
    </Router>
  );
}

export default App;
