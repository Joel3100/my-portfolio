import { Routes, Route } from "react-router-dom";
import Home from "./pages/HomePage";
import AllProjects from "./components/projects/AllProjects";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<AllProjects />} />
    </Routes>
  )
}

export default App
