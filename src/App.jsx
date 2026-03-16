import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";
import Home from "./components/Home"
import "./App.css"

function App() {
  const { theme } = useContext(ThemeContext);
  return (
    <div className={theme}>
      <Home />
    </div>
  )
}

export default App