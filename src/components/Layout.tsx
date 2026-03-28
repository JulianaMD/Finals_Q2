import { Outlet } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import Navbar from "./Navbar";

export default function Layout() {
  const { theme } = useTheme();

  return (
    <div className={`app-shell theme-${theme}`}>
      <Navbar />
      <main className="main-shell">
        <Outlet />
      </main>
    </div>
  );
}
