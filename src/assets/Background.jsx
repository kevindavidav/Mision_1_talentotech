import "./Background.css";

export default function Background({ fondo, setFondo }) {
  const toggleTheme = () => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(setFondo(fondo === "light" ? "dark" : "light"));
  };

  return (
    <div className={'background-container ${fondo}'}>
      <button onClick={toggleTheme}>
        Cambiar a modo {fondo === "oscuro" ? "claro" : "oscuro"}
      </button>
    </div>
  );
}