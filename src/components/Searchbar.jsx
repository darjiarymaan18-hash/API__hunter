import React, { useState } from "react";

const SearchBar = ({ onSearch}) => { 
  const [input, setInput] = useState(""); 

  const handleSearch = () => {
    if (input.trim() !== "") {
      onSearch(input);
    }
  };

  return (
    <div style={styles.container}>
      <input
        type="text"
        placeholder="Search GitHub user..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={styles.input}
      />
      <button onClick={handleSearch} style={styles.button}>
        Search
      </button>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    margin: "20px",
    gap: "10px",
  },
  input: {
    padding: "10px",
    width: "250px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 15px",
    backgroundColor: "#3498db",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor:"pointer",
  },
};

export default SearchBar;

