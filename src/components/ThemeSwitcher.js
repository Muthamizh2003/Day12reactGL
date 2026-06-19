import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function ThemeSwitcher() {

  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div
      style={{
        backgroundColor: theme === "dark" ? "#222" : "#fff",
        color: theme === "dark" ? "#fff" : "#000",
        padding: "20px",
        marginBottom: "20px"
      }}
    >
      <h2>Theme Context API</h2>

      <p>Current Theme: {theme}</p>

      <button onClick={toggleTheme}>
        Toggle Theme
      </button>

    </div>
  );
}

export default ThemeSwitcher;