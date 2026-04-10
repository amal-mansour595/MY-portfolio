import { useState, useEffect } from "react";
import Navbarr from "./components/Navbarr";
import "./App.css";
import Home from "./components/Home";
import About from "./components/About";
import Skils from "./components/Skils";
import Contact from "./components/Contact";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  // ✅ Appliquer le dark mode au BODY
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  return (
    <>
      <Navbarr darkMode={darkMode} toggleTheme={toggleTheme} />
      
      
      {/* Exemple contenu */}
      <div style={{textAlign: "center" }}>
       <Home/>
       <About/>
       <Skils/>
       <Contact/>
      </div>
    </>
  );
}

export default App;