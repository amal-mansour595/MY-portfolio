import "../styles/iconcontact.css";

function IconContact() {
  const icons = ["💌", "💬", "📤"]; // seulement 3 icons

  return (
    <div className="iconcontact-container">
      {icons.map((icon, i) => (
        <span key={i} className={`icon icon-${i}`}>
          {icon}
        </span>
      ))}
    </div>
  );
}

export default IconContact;