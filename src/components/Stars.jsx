import "../styles/stars.css"

function Stars() {
  const stars = Array.from({ length: 20 });

  return (
    <div className="iconcontact-container">
      {stars.map((_, i) => {
        const style = {
          left: Math.random() * 100 + "%",
          top: Math.random() * 100 + "%",
          fontSize: Math.random() * 10 + 10 + "px",
          animationDuration: Math.random() * 3 + 2 + "s",
        };

        return (
          <span key={i} className="star" style={style}>
            ✨
          </span>
        );
      })}
    </div>
  );
}

export default Stars;