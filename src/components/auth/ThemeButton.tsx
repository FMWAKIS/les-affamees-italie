type Theme = "light" | "dark";

interface ThemeButtonProps {
  theme: Theme;
  onToggle: () => void;
}

export default function ThemeButton({
  theme,
  onToggle,
}: ThemeButtonProps) {
  return (
    <button
      type="button"
      className="theme-button"
      onClick={onToggle}
      aria-label="Changer de thème"
    >
      <span>{theme === "light" ? "☾" : "☀"}</span>
      {theme === "light" ? "Mode sombre" : "Mode clair"}
    </button>
  );
}