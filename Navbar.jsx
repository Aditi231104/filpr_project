export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <span>Home</span>
        <span>Services</span>
        <span>Projects</span>
        <span>Testimonials</span>
        <span>Contact</span>
      </div>

      <div style={styles.right}>
        <span style={{ marginRight: "10px" }}>Subscribe Us</span>
        <input style={styles.input} placeholder="Enter Email Address" />
        <button style={styles.btn}>Subscribe</button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    background: "#2b7cff",
    padding: "15px 60px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "white"
  },
  left: {
    display: "flex",
    gap: "20px"
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },
  input: {
    padding: "8px",
    borderRadius: "5px",
    border: "none"
  },
  btn: {
    background: "white",
    color: "#2b7cff",
    border: "none",
    padding: "8px 14px",
    cursor: "pointer"
  }
};
