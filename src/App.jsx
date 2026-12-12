import { useState } from "react";
import { Sparkles, Compass, ArrowUpRight } from "lucide-react";
import Background from "./components/Background.jsx";
import OptionCard from "./components/OptionCard.jsx";
import "./App.css";

const OPTIONS = [
  {
    id: "Moritas go",
    icon: "https://res.cloudinary.com/db8e98ggo/image/upload/v1731124196/Que_esperas_._dqfhgg.png",
    eyebrow: "La merjor forma de comensar el dia ",
    title: "Moritas go",
    description:
      "Ordena tu desayuno favorito y recíbelo en la puerta de tu casa con un solo clic.",
    href: "https://moritasmenudi.netlify.app",
    imagefodo:
      "https://res.cloudinary.com/db8e98ggo/image/upload/v1760223333/26_hrynkx.png",
  },
  {
    id: "Long ",
    icon: "https://res.cloudinary.com/db8e98ggo/image/upload/v1792866187/Usa_la_imagen_adjunta_como_referencia_maestra_del_personaje_y_desarrolla_una_identidad_gr%C3%A1fica_comercial_completa_para_una_marca_de_comida._El_objetivo_es_crear_una_marca_gastron%C3%B3mica_atractiva_m_5_z3y2vl.png",
    eyebrow: "Es hora de un wrap",
    title: "Long wraps",
    description:
      "Disfruta algo delicioso  sorprendete con una nueva experiencia de sabor!",
    href: "https://longwraps.netlify.app",
    imagefodo:
      "https://res.cloudinary.com/db8e98ggo/image/upload/v1793133700/Usa_la_imagen_adjunta_como_referencia_maestra_del_personaje_y_desarrolla_una_identidad_gr%C3%A1fica_comercial_completa_para_una_marca_de_comida._El_objetivo_es_crear_una_marca_gastron%C3%B3mica_atractiva_m_9_l4omfk.png",
  },
];

function App() {
  const [leaving, setLeaving] = useState(null);

  const handleSelect = (option) => {
    if (leaving) return;
    setLeaving(option.id);
    window.setTimeout(() => {
      window.location.href = option.href;
    }, 520);
  };

  return (
    <div className={`stage${leaving ? " stage--leaving" : ""}`}>
      <Background />

      <main className="shell" aria-labelledby="shell-title">
        <section className="intro">
          <h1 id="shell-title" className="intro__title">
            Elige tu <em>camino</em>.
          </h1>
          <p className="intro__lede">
            Dos puertas. Una decisión. Avanza hacia la experiencia que resuena
            contigo.
          </p>
        </section>

        <section
          className="options"
          role="group"
          aria-label="Dos opciones principales"
        >
          {OPTIONS.map((option, i) => (
            <OptionCard
              key={option.id}
              option={option}
              index={i}
              onSelect={handleSelect}
              selected={leaving === option.id}
              dimmed={leaving && leaving !== option.id}
            />
          ))}
        </section>

        <footer className="hint" aria-hidden="true">
          <ArrowUpRight size={14} strokeWidth={1.5} />
          <span>Toca una opción para continuar</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
