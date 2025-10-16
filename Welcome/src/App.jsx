import React from "react";
import Welcome from "./Welcome";

function App() {
  const students = ["Deepak", "Aisha", "Ravi", "Meera"];

  return (
    <div className="app-container">
      <h1>Student Dashboard</h1>

      {/* Render the component dynamically with different names */}
      {students.map((student, index) => (
        <Welcome key={index} name={student} />
      ))}
    </div>
  );
}

export default App;