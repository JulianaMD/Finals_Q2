import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const links = [
  { to: "/", label: "Todo Board", end: true },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const { theme, setTheme, themes } = useTheme();

  return (
    <header className="navbar">
      <div>
        <p className="eyebrow">Finals_Q2</p>
        <h1>Focus-Flow Todo Board</h1>
      </div>

      <div className="nav-controls">
        <nav className="nav-links" aria-label="Primary">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                isActive ? "nav-link nav-link-active" : "nav-link"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <label className="theme-picker">
          <span>Theme</span>
          <select
            value={theme}
            onChange={(event) => setTheme(event.target.value as typeof theme)}
          >
            {themes.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </header>
  );
}
