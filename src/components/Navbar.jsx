import React from "react";

const Navbar = () => {
  return (
    <div style={styles.navbar}>
      <h2 style={styles.title}>API Hunter</h2>
    </div>
  );
};

const styles = {
  navbar: {
    backgroundColor: "#2ecc71",
    padding: "15px",
    textAlign: "center",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "20px",
  },
  title: {
    margin: 0,
  },
};

export default Navbar;





