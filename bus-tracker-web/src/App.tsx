// App.tsx
import React from "react";

import NextBus from "./components/NextBus.tsx";

function App() {
  return (
    <div
      className="App"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        textAlign: "center",
      }}
    >
      <h1>CDU School Bus Tracker</h1>
      <NextBus />
      
    </div>
  );
}


export default App;
