import { useTheme } from "../hooks/useTheme"

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="
        rounded-full px-3 py-1 text-sm
        bg-yellow-400 text-black
        hover:opacity-90 transition
      "
    >
      {theme === "light" && "☀ Claro"}
      {theme === "dark" && "🌙 Escuro"}
      {theme === "auto" && "💻 Auto"}
    </button>
  )
}