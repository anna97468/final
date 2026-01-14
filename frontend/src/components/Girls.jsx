import girl1 from "../assets/girl1.jpg";
import girl2 from "../assets/girl2.jpg";
import girl3 from "../assets/girl3.jpg";

function Girls() {
  return (
    <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
      <img src={girl1} alt="Girl 1" style={{ width: "150px", borderRadius: "10px" }} />
      <img src={girl2} alt="Girl 2" style={{ width: "150px", borderRadius: "10px" }} />
      <img src={girl3} alt="Girl 3" style={{ width: "150px", borderRadius: "10px" }} />
    </div>
  );
}

export default Girls;
