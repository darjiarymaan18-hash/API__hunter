import React from "react";

const Loader = () => {

  return (
     <div style={styles.container}>
      <div style={styles.spinner}></div> 
     </div>  
  );
};

const styles = {
  container: {
    display:"flex",
    justifyContent:"center",
    alignItems: "center",
    height: "100px",
  },
  spinner: {
    width: "40px",
    height: "40px",
    border: "5px solid #ccc",
    borderTop: "5px solid #3498db",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
};


const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`, styleSheet.cssRules.length);

export default Loader;

