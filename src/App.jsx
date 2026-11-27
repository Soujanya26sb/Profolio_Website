import { useEffect } from "react";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import ClientWork from "./components/ClientWork";
import RealWorldProject from "./components/RealWorldProject";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Footer from "./components/Footer";

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Home />
      <div className="reveal"><About /></div>
      <div className="reveal"><Skills /></div>
      <div className="reveal"><Experience /></div>
      <div className="reveal"><ClientWork /></div>
      <div className="reveal"><RealWorldProject /></div>
      <div className="reveal"><Projects /></div>
      <div className="reveal"><Certificates /></div>
      <Footer />
    </>
  );
}

export default App;
