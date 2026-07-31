import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Places from "./pages/Places.jsx";
import Hospitals from "./pages/Hospitals.jsx";
import Schools from "./pages/Schools.jsx";
import Emergency from "./pages/Emergency.jsx";
import Events from "./pages/Events.jsx";
import Complaints from "./pages/Complaints.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/places" element={<Places />} />
          <Route path="/hospitals" element={<Hospitals />} />
          <Route path="/schools" element={<Schools />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/events" element={<Events />} />
          <Route path="/complaints" element={<Complaints />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
