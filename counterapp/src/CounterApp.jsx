import React, { useState } from "react";

export default function CounterApp() {
  const [count, setCount] = useState(0);

  return (
    <div style={styles.container}>
      <h1>Counter App</h1>
      <h2>{count}</h2>

      <div style={styles.buttonGroup}>
        <button style={styles.btn} onClick={() => setCount(count + 1)}> Increment</button>
        <button style={styles.btn} onClick={() => setCount(count - 1)}> Decrement</button>
        <button style={styles.resetBtn} onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}


const styles = {
  container: {
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    marginTop: "50px"
  },
  buttonGroup: {
    marginTop: "20px"
  },
  btn: {
    margin: "5px",
    padding: "10px 15px",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "5px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none"
  },
  resetBtn: {
    margin: "5px",
    padding: "10px 15px",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "5px",
    backgroundColor: "red",
    color: "white",
    border: "none"
  }
};
