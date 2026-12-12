import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

function OptionCard({ option, index, onSelect, selected, dimmed }) {
  const { icon: Icon, title, description, eyebrow, imagefodo } = option;
  const cardRef = useRef(null);
  const [pointer, setPointer] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y, active: true });
  };

  const handleLeave = () => setPointer((p) => ({ ...p, active: false }));

  const handleActivate = () => onSelect(option);

  const handleKey = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleActivate();
    }
  };

  const style = {
    "--px": `${pointer.x}%`,
    "--py": `${pointer.y}%`,
    "--delay": `${0.25 + index * 0.12}s`,
    "--card-bg": imagefodo ? `url("${imagefodo}")` : "none",
  };

  const classes = [
    "option",
    pointer.active ? "option--hover" : "",
    selected ? "option--selected" : "",
    dimmed ? "option--dimmed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={cardRef}
      type="button"
      className={classes}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onFocus={() => setPointer({ x: 50, y: 50, active: true })}
      onBlur={handleLeave}
      onClick={handleActivate}
      onKeyDown={handleKey}
      aria-label={`${title}. ${description}`}
    >
      <span className="option__glow" aria-hidden="true" />
      <span className="option__border" aria-hidden="true" />

      <span className="option__inner">
        <span className="option__top">
          <span className="option__eyebrow">{eyebrow}</span>
          <span className="option__arrow" aria-hidden="true">
            <ArrowUpRight size={18} strokeWidth={1.4} />
          </span>
        </span>

        <span className="option__icon-wrap" aria-hidden="true">
          <span className="option__icon-ring" />
          <span className="option__icon-ring option__icon-ring--2" />
          <span className="option__icon">
            <img src={Icon} className="logoico" alt="" />
          </span>
        </span>

        <span className="option__body">
          <span className="option__title">{title}</span>
          <span className="option__desc">{description}</span>
        </span>

        <span className="option__cta" aria-hidden="true">
          <span className="option__cta-label">Entrar</span>
          <span className="option__cta-line" />
        </span>
      </span>
    </button>
  );
}

export default OptionCard;
