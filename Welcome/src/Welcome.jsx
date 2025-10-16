import React from "react";
import "./Welcome.css"; 

function Welcome(props) {
  return (
    <div className="welcome-card">
      <h2>Welcome, {props.name}!</h2>
    </div>
  );
}

export default Welcome;